import { format } from 'date-fns';
import { Laugh, Smile, Meh, Frown, Angry, Sparkles } from 'lucide-react';

import type { DiaryEntry, Mood } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

const moodIcons: Record<Mood, React.ReactNode> = {
  ecstatic: <Laugh className="h-5 w-5" />,
  happy: <Smile className="h-5 w-5" />,
  neutral: <Meh className="h-5 w-5" />,
  sad: <Frown className="h-5 w-5" />,
  crying: <Angry className="h-5 w-5" />,
};

function getSentimentColor(score: number) {
    if (score > 0.3) return 'bg-green-500';
    if (score < -0.3) return 'bg-red-500';
    return 'bg-yellow-500';
}

export function DiaryEntryView({ entry }: { entry: DiaryEntry }) {
  const normalizedScore = (entry.sentimentScore + 1) / 2 * 100;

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
        <div className="flex-1 w-full">
            <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-semibold">AI Sentiment Analysis:</span>
                <Badge variant="outline" className="capitalize">{entry.sentiment}</Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-16">Negative</span>
                <Progress value={normalizedScore} className="flex-1 [&>div]:bg-gradient-to-r [&>div]:from-red-500 [&>div]:via-yellow-500 [&>div]:to-green-500" />
                <span className="w-16 text-right">Positive</span>
            </div>
        </div>
      </CardFooter>
    </Card>
  );
}
