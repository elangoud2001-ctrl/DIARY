'use client';

import { Laugh, Smile, Meh, Frown, Angry } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { Mood } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const moodOptions: { value: Mood; label: string; icon: React.ReactNode }[] = [
  { value: 'ecstatic', label: 'Ecstatic', icon: <Laugh className="h-8 w-8" /> },
  { value: 'happy', label: 'Happy', icon: <Smile className="h-8 w-8" /> },
  { value: 'neutral', label: 'Neutral', icon: <Meh className="h-8 w-8" /> },
  { value: 'sad', label: 'Sad', icon: <Frown className="h-8 w-8" /> },
  { value: 'crying', label: 'Crying', icon: <Angry className="h-8 w-8" /> },
];

interface MoodSelectorProps {
  value: Mood;
  onChange: (value: Mood) => void;
}

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      className="grid grid-cols-5 gap-4"
    >
      {moodOptions.map((option) => (
        <Label
          key={option.value}
          htmlFor={option.value}
          className={cn(
            'flex flex-col items-center justify-center gap-2 rounded-lg border-2 p-4 cursor-pointer transition-all',
            'hover:bg-accent hover:text-accent-foreground',
            value === option.value ? 'border-primary bg-primary/10' : 'border-border'
          )}
        >
          <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
          {option.icon}
          <span className="font-medium text-sm">{option.label}</span>
        </Label>
      ))}
    </RadioGroup>
  );
}
