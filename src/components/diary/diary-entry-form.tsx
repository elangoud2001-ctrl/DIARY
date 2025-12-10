'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { moods, type DiaryEntry } from '@/lib/types';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MoodSelector } from '@/components/diary/mood-selector';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
  title: z.string().min(1, { message: 'Title is required.' }),
  content: z.string().min(1, { message: 'Content cannot be empty.' }),
  mood: z.enum(moods, { required_error: 'Please select a mood.' }),
});

type FormData = z.infer<typeof formSchema>;

interface DiaryEntryFormProps {
  onSave: (entry: DiaryEntry) => void;
}

export function DiaryEntryForm({ onSave }: DiaryEntryFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      mood: 'neutral',
    },
  });

  const onSubmit = (data: FormData) => {
    try {
      const newEntry: DiaryEntry = {
        id: new Date().toISOString() + Math.random(),
        title: data.title,
        content: data.content,
        mood: data.mood,
        createdAt: new Date(),
      };

      onSave(newEntry);
      
      toast({
        title: 'Success!',
        description: 'Your diary entry has been saved.',
      });

      // Reset form and redirect
      form.reset();
      router.push(`/?id=${newEntry.id}`);

    } catch (e) {
      console.error(e);
      toast({
        title: 'Oops!',
        description: 'An error occurred while saving the entry.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Title</FormLabel>
              <FormControl>
                <Input placeholder="A memorable day..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Today I'm feeling...</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell me all about it..."
                  className="min-h-[200px] resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mood"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">My Mood</FormLabel>
              <FormControl>
                <MoodSelector value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg">
          Save Entry
        </Button>
      </form>
    </Form>
  );
}
