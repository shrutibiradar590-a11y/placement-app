interface ContextHeaderProps {
  title: string;
  subtitle?: string;
}

export function ContextHeader({ title, subtitle }: ContextHeaderProps) {
  return (
    <div className="py-10 px-6 border-b border-border">
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 text-lg text-muted max-w-text">
          {subtitle}
        </p>
      )}
    </div>
  );
}
