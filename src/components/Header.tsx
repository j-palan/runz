import { User } from '@/types';
import { ChevronLeft, User as UserIcon, LogOut, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
  title: string;
  subtitle?: string;
  user?: User;
  showBack?: boolean;
  onBack?: () => void;
}

export function Header({ title, subtitle, user, showBack, onBack }: HeaderProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-primary/10">
      <div className="relative flex items-center justify-between p-4">
        <div className="flex items-center gap-3 z-10">
          {/* Basketball Icon - Home Button */}
          <button
            onClick={handleHomeClick}
            className="w-15 h-15 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <img 
              src="/basketball-aesthetic-ball-24162.svg" 
              alt="Home" 
              className="w-16 h-16"
            />
          </button>
          
          {showBack && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onBack}
              className="hover:bg-primary/10 hover:text-primary"
            >
              <ChevronLeft className="w-7 h-7" strokeWidth={3} />
            </Button>
          )}
        </div>

        {/* Centered Title - Absolutely positioned for true center */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 className="font-display text-3xl font-black text-foreground tracking-tighter">{title}</h1>
        </div>

        {/* Right side - User or spacer */}
        <div className="z-10">

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                    <UserIcon className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border/50">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  onClick={() => navigate('/active-players')} 
                  className="cursor-pointer hover:bg-primary/10"
                >
                  <Users className="mr-2 h-4 w-4" />
                  <span>Active Players</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => navigate('/profile')} 
                  className="cursor-pointer hover:bg-primary/10"
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  <span>View Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer hover:bg-primary/10">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
