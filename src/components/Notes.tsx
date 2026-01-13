'use client';

import { useEffect, useRef } from 'react';

interface NotesProps {
  notes: string;
  onUpdateNotes: (notes: string) => void;
}

export function Notes({ notes, onUpdateNotes }: NotesProps) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;

    // Debounce the save to localStorage
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onUpdateNotes(value);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-sm font-medium text-[#a1a1a1] px-3 py-2 border-b border-[#262626]">
        Notes
      </h3>
      <textarea
        defaultValue={notes}
        onChange={handleChange}
        placeholder="Write your notes here..."
        className="flex-1 p-3 bg-transparent text-sm text-[#e5e5e5] placeholder-[#525252] resize-none focus:outline-none"
      />
    </div>
  );
}
