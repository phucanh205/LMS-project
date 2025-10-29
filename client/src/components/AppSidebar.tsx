import { Link, useLocation } from 'wouter';
import { BookOpen, FileText, Bell, User, Search, GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navigationItems = [
  { icon: BookOpen, label: 'Classes', href: '/classes', testId: 'nav-classes' },
  { icon: GraduationCap, label: 'Attendance', href: '/attendance', testId: 'nav-attendance' },
  { icon: Bell, label: 'Notifications', href: '/notifications', testId: 'nav-notifications' },
  { icon: FileText, label: 'Files', href: '/files', testId: 'nav-files' },
  { icon: User, label: 'Profile', href: '/profile', testId: 'nav-profile' },
];

export default function AppSidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 h-screen bg-background border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-foreground rounded-lg flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-background" />
          </div>
          <span className="text-lg font-bold">Teacher Portal</span>
        </div>
      </div>

      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search"
            className="pl-9 h-10"
            data-testid="input-search"
          />
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navigationItems.map((item) => {
          const isActive = location === item.href || location.startsWith(item.href + '/');
          const Icon = item.icon;
          
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#C3F4D9] text-foreground font-medium'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
                data-testid={item.testId}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary text-primary-foreground">AJ</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm truncate">Alex johnson</div>
            <div className="text-xs text-muted-foreground">Teacher</div>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full bg-[#FFE5E5] border-[#FFE5E5] text-destructive hover:bg-[#FFE5E5]/80"
          data-testid="button-get-help"
        >
          Get Help
        </Button>
      </div>
    </div>
  );
}
