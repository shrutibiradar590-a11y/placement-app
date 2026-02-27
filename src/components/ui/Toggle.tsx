import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ToggleProps {
  value: 'know' | 'practice';
  onChange: (value: 'know' | 'practice') => void;
  knowLabel?: string;
  practiceLabel?: string;
}

const Toggle = React.forwardRef<HTMLDivElement, ToggleProps>(
  ({ value, onChange, knowLabel = 'I know this', practiceLabel = 'Need practice' }, ref) => {
    return (
      <div ref={ref} className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange('know')}
          className={cn(
            'px-3 py-1 text-sm font-medium rounded-full transition-all duration-150',
            value === 'know'
              ? 'bg-success text-white'
              : 'bg-border text-muted hover:text-foreground'
          )}
        >
          {knowLabel}
        </button>
        <button
          type="button"
          onClick={() => onChange('practice')}
          className={cn(
            'px-3 py-1 text-sm font-medium rounded-full transition-all duration-150',
            value === 'practice'
              ? 'bg-warning text-white'
              : 'bg-border text-muted hover:text-foreground'
          )}
        >
          {practiceLabel}
        </button>
      </div>
    );
  }
);
Toggle.displayName = 'Toggle';

export { Toggle };
