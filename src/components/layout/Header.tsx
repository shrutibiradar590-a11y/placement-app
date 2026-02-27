import { User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <h1 className="font-serif text-xl font-semibold text-foreground">
        Placement Prep
      </h1>
      
      <div className="flex items-center gap-4">
        <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-white">
          <User className="h-5 w-5" />
        </div>
      </div>
    </header>
  );
}
