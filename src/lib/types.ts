export const moods = ['ecstatic', 'happy', 'neutral', 'sad', 'crying'] as const;
export type Mood = (typeof moods)[number];

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  mood: Mood;
  sentiment: string;
  sentimentScore: number;
}
