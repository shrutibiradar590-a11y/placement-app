import { Badge } from '../ui/Badge';

interface TopBarProps {
  step?: number;
  totalSteps?: number;
  status?: 'not-started' | 'in-progress' | 'shipped';
}

export function TopBar({ step = 1, totalSteps = 10, status = 'in-progress' }: TopBarProps) {
  const statusVariants = {
    'not-started': 'secondary' as const,
    'in-progress': 'warning' as const,
    'shipped': 'success' as const,
  };

  const statusLabels = {
    'not-started': 'Not Started',
    'in-progress': 'In Progress',
    'shipped': 'Shipped',
  };

  return (
    <div className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="font-serif text-lg font-semibold text-foreground">
        KodNest Premium
      </div>
      
      <div className="text-sm text-muted">
        Step {step} / {totalSteps}
      </div>
      
      <Badge variant={statusVariants[status]}>
        {statusLabels[status]}
      </Badge>
    </div>
  );
}
