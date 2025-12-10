'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { moods } from '@/lib/types';

import { saveDiaryEntry, type FormState } from '@/app/actions';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MoodSelector } from '@/components/diary/mood-selector';
import { SubmitButton } from '@/components/diary/submit-button';

const formSchema = z.object({
  title: z.string().min(1, { message: 'Title is required.' }),
  content: z.string().min(1, { message: 'Content cannot be empty.' }),
  mood: z.enum(moods, { required_error: 'Please select a mood.' }),
});

export function DiaryEntryForm() {
  const { toast } = useToast();
  const [state, formAction] = useFormState<FormState, FormData>(saveDiaryEntry, undefined);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      mood: 'neutral',
    },
    // Pass errors from server action to the form
    errors: state?.errors ? {
        title: state.errors.title?.[0],
        content: state.errors.content?.[0],
        mood: state.errors.mood?.[0],
    } : undefined,
  });

  useEffect(() => {
    if (state?.message && state?.errors) {
      toast({
        title: 'Oops!',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);


  return (
    <Form {...form}>
      <form action={formAction} className="space-y-8">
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
        <SubmitButton>Save Entry</SubmitButton>
      </form>
    </Form>
  );
}
