'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { BookHeart, PlusCircle } from 'lucide-react';
import { format } from 'date-fns';

import type { DiaryEntry } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface DiaryListProps {
  entries: DiaryEntry[];
  selectedId?: string;
}

export function DiaryList({ entries, selectedId }: DiaryListProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <BookHeart className="text-primary w-8 h-8" />
          <h1 className="text-2xl font-headline font-bold">Dear Diary</h1>
        </div>
        <Link href="/" className="mt-4 block">
          <Button variant="outline" className="w-full">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Entry
          </Button>
        </Link>
      </header>
      <ScrollArea className="flex-grow">
        <nav className="p-4">
          <ul className="space-y-2">
            {entries.map((entry) => {
              const isActive = selectedId === entry.id;
              return (
                <li key={entry.id}>
                  <Link
                    href={`/?id=${entry.id}`}
                    className={cn(
                      'block p-3 rounded-lg transition-colors',
                      isActive
                        ? 'bg-primary/20 text-primary-foreground'
                        : 'hover:bg-accent/50 dark:hover:bg-accent'
                    )}
                  >
                    <h2 className="font-semibold font-headline truncate">{entry.title}</h2>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(entry.createdAt), 'MMMM d, yyyy')}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </ScrollArea>
    </div>
  );
}
