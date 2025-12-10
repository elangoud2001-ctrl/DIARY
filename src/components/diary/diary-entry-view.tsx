import { format } from 'date-fns';
import { Laugh, Smile, Meh, Frown, Angry } from 'lucide-react';

import type { DiaryEntry, Mood } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const moodIcons: Record<Mood, React.ReactNode> = {
  ecstatic: <Laugh className="h-5 w-5" />,
  happy: <Smile className="h-5 w-5" />,
  neutral: <Meh className="h-5 w-5" />,
  sad: <Frown className="h-5 w-5" />,
  crying: <Angry className="h-5 w-5" />,
};

export function DiaryEntryView({ entry }: { entry: DiaryEntry }) {

  return (
    <Card className="shadow-lg animate-fade-in w-full">
      <CardHeader>
        <CardTitle className="font-headline text-4xl">{entry.title}</CardTitle>
        <CardDescription>
          {format(new Date(entry.createdAt), 'eeee, MMMM d, yyyy')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-lg leading-relaxed whitespace-pre-wrap">{entry.content}</p>
      </CardContent>
      <Separator className="my-4" />
      <CardFooter className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="flex items-center gap-2">
            <span className="font-semibold">Mood:</span>
            <Badge variant="secondary" className="capitalize flex items-center gap-2">
                {moodIcons[entry.mood]}
                {entry.mood}
            </Badge>
        </div>
      </CardFooter>
    </Card>
  );
}
