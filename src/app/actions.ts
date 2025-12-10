'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { DiaryEntry, Mood } from '@/lib/types';
import { moods } from '@/lib/types';
import { analyzeDiaryEntrySentiment } from '@/ai/flows/analyze-diary-entry-sentiment';
import { redirect } from 'next/navigation';

// In-memory "database"
const diaryEntries: DiaryEntry[] = [
    {
        id: '1',
        title: 'A Beautiful Day',
        content: 'Today was a truly beautiful day. The sun was shining, the birds were singing, and I felt a deep sense of peace and happiness. I went for a long walk in the park and just enjoyed being in nature. It reminded me how much beauty there is in the world if we just take a moment to look.',
        mood: 'happy',
        createdAt: new Date(Date.now() - 86400000 * 2),
        sentiment: 'positive',
        sentimentScore: 0.9
    },
    {
        id: '2',
        title: 'Feeling a Bit Down',
        content: "I'm feeling a bit down today. Nothing major happened, but I have this lingering feeling of sadness. It's like a grey cloud hanging over me. I tried to shake it off, but it's been difficult. I hope tomorrow is a better day.",
        mood: 'sad',
        createdAt: new Date(Date.now() - 86400000),
        sentiment: 'negative',
        sentimentScore: -0.7
    }
];

export async function getDiaryEntries(): Promise<DiaryEntry[]> {
  // In a real app, you'd fetch this from a database
  return Promise.resolve(diaryEntries.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
}

const formSchema = z.object({
  title: z.string().min(1, { message: 'Title is required.' }),
  content: z.string().min(1, { message: 'Content cannot be empty.' }),
  mood: z.enum(moods, { required_error: 'Please select a mood.' }),
});

export type FormState = {
    message: string;
    errors: {
        title?: string[];
        content?: string[];
        mood?: string[];
    } | undefined;
} | undefined;


export async function saveDiaryEntry(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    mood: formData.get('mood'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check your input.',
    };
  }

  const { title, content, mood } = validatedFields.data;

  let newEntryId: string | null = null;
  try {
    const sentimentResult = await analyzeDiaryEntrySentiment({ diaryEntry: content });

    const newEntry: DiaryEntry = {
      id: new Date().toISOString() + Math.random(), // simple unique ID for this example
      title,
      content,
      mood,
      createdAt: new Date(),
      sentiment: sentimentResult.sentiment,
      sentimentScore: sentimentResult.score,
    };

    diaryEntries.unshift(newEntry);
    newEntryId = newEntry.id;

  } catch (e) {
    console.error(e);
    return {
      message: 'An error occurred while analyzing or saving the entry.',
      errors: undefined,
    };
  }
  
  revalidatePath('/');
  if (newEntryId) {
    redirect(`/?id=${newEntryId}`);
  }

  return { message: 'Entry saved successfully.', errors: undefined };
}
