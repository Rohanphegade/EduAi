import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../utils';

interface AIBadgeProps {
  label: string;
  className?: string;
}

export default function AIBadge({ label, className }: AIBadgeProps) {
  return (
    <div className={cn(
      "inline-flex items-center gap-1 bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-orange-200/50 uppercase tracking-wider shadow-sm",
      className
    )}>
      <Sparkles size={10} className="text-orange-500" />
      {label}
    </div>
  );
}
