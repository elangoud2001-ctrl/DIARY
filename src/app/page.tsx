'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { DiaryList } from '@/components/diary/diary-list';
import { DiaryEntryForm } from '@/components/diary/diary-entry-form';
import { DiaryEntryView } from '@/components/diary/diary-entry-view';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { DiaryEntry } from '@/lib/types';

export default function Home() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const searchParams = useSearchParams();
  const selectedId = searchParams.get('id');

  useEffect(() => {
    // Load entries from localStorage on the client
    const storedEntries = localStorage.getItem('diaryEntries');
    if (storedEntries) {
      const parsedEntries = JSON.parse(storedEntries).map((entry: any) => ({
        ...entry,
        createdAt: new Date(entry.createdAt),
      }));
      setEntries(parsedEntries.sort((a: DiaryEntry, b: DiaryEntry) => b.createdAt.getTime() - a.createdAt.getTime()));
    }
  }, []);

  const handleSaveEntry = (newEntry: DiaryEntry) => {
    const updatedEntries = [newEntry, ...entries].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    setEntries(updatedEntries);
    localStorage.setItem('diaryEntries', JSON.stringify(updatedEntries));
  };
  
  const selectedEntry = entries.find((e) => e.id === selectedId);

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <div className="grid md:grid-cols-[350px_1fr] min-h-screen">
        <aside className="md:col-span-1 bg-card/50 dark:bg-card/20 border-r border-border flex flex-col">
          <DiaryList entries={entries} selectedId={selectedEntry?.id} />
        </aside>
        <ScrollArea className="md:col-span-1">
          <main className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              {selectedEntry ? (
                <DiaryEntryView entry={selectedEntry} />
              ) : (
                <Card className="shadow-lg animate-fade-in border-dashed border-2">
                  <CardHeader>
                    <CardTitle className="font-headline text-3xl">New Entry</CardTitle>
                    <CardDescription>What's on your mind today?</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DiaryEntryForm onSave={handleSaveEntry} />
                  </CardContent>
                </Card>
              )}
            </div>
          </main>
        </ScrollArea>
      </div>
    </div>
  );
}
