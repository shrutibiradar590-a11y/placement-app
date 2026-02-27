import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Code, ClipboardList, BookOpen, User, History } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/practice', label: 'Practice', icon: Code },
  { path: '/assessments', label: 'Assessments', icon: ClipboardList },
  { path: '/resources', label: 'Resources', icon: BookOpen },
  { path: '/history', label: 'History', icon: History },
  { path: '/profile', label: 'Profile', icon: User },
];

export function Sidebar() {
  return (
    <aside className="w-60 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="font-serif text-xl font-semibold text-foreground">
          Placement Prep
        </h2>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-accent text-white'
                    : 'text-muted hover:text-foreground hover:bg-border'
                )
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-white font-medium">
            U
          </div>
          <div className="text-sm">
            <p className="font-medium text-foreground">User</p>
            <p className="text-muted">Student</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
