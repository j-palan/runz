import { useState } from 'react';
import { Header } from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Trophy, 
  TrendingUp, 
  Target, 
  Zap, 
  Award,
  Star,
  Flame,
  Crown,
  Shield,
  Users,
  Clock,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Available positions
const positions = ['PG', 'SG', 'SF', 'PF', 'C', 'Guard', 'Forward'];

// Mock player stats - will be replaced with real data
const initialStats = {
  overallRating: 92,
  gamesPlayed: 156,
  wins: 98,
  winRate: 63,
  currentStreak: 7,
  longestStreak: 12,
  avgTeammateRating: 4.6,
  totalRatings: 234,
  position: 'PG',
  xp: 2340,
  xpToNext: 500,
};

// Mock badges - earned achievements
const badges = [
  { id: 1, name: 'Assist King', icon: Users, color: 'bg-blue-500', unlocked: true, rarity: 'legendary' },
  { id: 2, name: 'Clutch', icon: Target, color: 'bg-red-500', unlocked: true, rarity: 'epic' },
  { id: 3, name: 'Hot Streak', icon: Flame, color: 'bg-orange-500', unlocked: true, rarity: 'rare' },
  { id: 4, name: 'Team Player', icon: Shield, color: 'bg-green-500', unlocked: true, rarity: 'rare' },
  { id: 5, name: 'MVP', icon: Crown, color: 'bg-yellow-500', unlocked: false, rarity: 'legendary' },
  { id: 6, name: 'Speedster', icon: Zap, color: 'bg-purple-500', unlocked: false, rarity: 'epic' },
  { id: 7, name: 'Champion', icon: Trophy, color: 'bg-primary', unlocked: false, rarity: 'legendary' },
  { id: 8, name: 'All-Star', icon: Star, color: 'bg-cyan-500', unlocked: false, rarity: 'epic' },
];

export function Profile() {
  const { user } = useAuth();
  const [stats, setStats] = useState(initialStats);
  const [showPositionDialog, setShowPositionDialog] = useState(false);

  if (!user) return null;

  const progressPercent = (stats.xp / (stats.xp + stats.xpToNext)) * 100;

  const handlePositionChange = (newPosition: string) => {
    setStats({ ...stats, position: newPosition });
    setShowPositionDialog(false);
  };

  return (
    <div className="min-h-screen court-pattern pb-20">
      <Header
        title="PROFILE"
        user={user}
        showBack={false}
      />

      <main className="container max-w-lg mx-auto p-6 space-y-6">
        {/* Player Card - NBA 2K Style */}
        <Card className="relative overflow-hidden border-2 border-primary/30 bg-gradient-to-br from-card via-card to-primary/5">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 20px 20px, white 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>
          
          <CardContent className="p-6 relative">
            {/* Player Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-xl border-3 border-background">
                <span className="font-display text-3xl font-black text-white">
                  {user.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="font-display text-3xl font-black text-foreground tracking-tight leading-none">
                  {user.name.split(' ')[0].toUpperCase()}
                </h2>
              </div>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center shadow-2xl border-4 border-background">
                <div className="text-center">
                  <div className="font-display text-3xl font-black text-white leading-none">
                    {stats.overallRating}
                  </div>
                  <div className="text-[8px] text-white/80 font-bold">OVR</div>
                </div>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-muted-foreground">XP</span>
                <span className="text-primary">{stats.xp} / {stats.xp + stats.xpToNext}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-orange-600 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Position Selection Dialog */}
        <Dialog open={showPositionDialog} onOpenChange={setShowPositionDialog}>
          <DialogContent className="bg-card border-border/50 max-w-sm">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl font-black tracking-tight">SELECT POSITION</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3 py-4">
              {positions.map((position) => (
                <Button
                  key={position}
                  variant={stats.position === position ? "default" : "outline"}
                  onClick={() => handlePositionChange(position)}
                  className="h-16 font-display text-xl font-black"
                >
                  {position}
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Games Played */}
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
                <Trophy className="w-5 h-5 text-primary" strokeWidth={3} />
              </div>
              <div className="font-display text-3xl font-black text-foreground">{stats.gamesPlayed}</div>
              <div className="text-xs font-bold text-muted-foreground mt-0.5">GAMES</div>
            </CardContent>
          </Card>

          {/* Win Rate */}
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-5 h-5 text-green-500" strokeWidth={3} />
              </div>
              <div className="font-display text-3xl font-black text-foreground">{stats.winRate}%</div>
              <div className="text-xs font-bold text-muted-foreground mt-0.5">WIN RATE</div>
            </CardContent>
          </Card>

          {/* Current Streak */}
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-2">
                <Flame className="w-5 h-5 text-primary" strokeWidth={3} />
              </div>
              <div className="font-display text-3xl font-black text-primary">{stats.currentStreak}</div>
              <div className="text-xs font-bold text-primary mt-0.5">STREAK</div>
            </CardContent>
          </Card>

          {/* Teammate Rating */}
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-2">
                <Star className="w-5 h-5 text-yellow-500" strokeWidth={3} />
              </div>
              <div className="font-display text-3xl font-black text-foreground">{stats.avgTeammateRating}</div>
              <div className="text-xs font-bold text-muted-foreground mt-0.5">RATING</div>
            </CardContent>
          </Card>
        </div>

        {/* Badges Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-primary rounded-full"></div>
              <h3 className="font-display text-2xl font-black text-foreground tracking-tight">BADGES</h3>
            </div>
            <div className="px-2 py-1 rounded-full bg-primary/10">
              <span className="text-xs font-bold text-primary">
                {badges.filter(b => b.unlocked).length}/{badges.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {badges.map((badge) => {
              const Icon = badge.icon;
              return (
                <button
                  key={badge.id}
                  className={cn(
                    "relative aspect-square rounded-2xl border-2 transition-all duration-300",
                    badge.unlocked 
                      ? "bg-gradient-to-br from-card to-card/50 border-primary/30 hover:scale-105 active:scale-95" 
                      : "bg-card/30 border-muted/20 opacity-40"
                  )}
                  title={badge.name}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
                    <div className={cn(
                      "w-8 h-8 rounded-xl flex items-center justify-center mb-1",
                      badge.unlocked ? `${badge.color}/20` : "bg-muted/20"
                    )}>
                      <Icon 
                        className={cn(
                          "w-5 h-5",
                          badge.unlocked ? `text-${badge.color.replace('bg-', '')}` : "text-muted-foreground"
                        )} 
                        strokeWidth={2.5} 
                      />
                    </div>
                    <span className="text-[9px] font-bold text-center leading-tight text-muted-foreground">
                      {badge.name.split(' ')[0]}
                    </span>
                  </div>
                  {badge.unlocked && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background flex items-center justify-center">
                      <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Recent Performance */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-primary rounded-full"></div>
            <h3 className="font-display text-2xl font-black text-foreground tracking-tight">RECENT</h3>
          </div>

          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-muted-foreground">LAST 10 GAMES</span>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-green-500">7W</span>
                  <span className="text-sm text-muted-foreground">-</span>
                  <span className="text-sm font-bold text-red-500">3L</span>
                </div>
              </div>
              <div className="flex gap-1">
                {['W', 'W', 'L', 'W', 'W', 'W', 'L', 'W', 'L', 'W'].map((result, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex-1 h-2 rounded-full",
                      result === 'W' ? "bg-green-500" : "bg-red-500"
                    )}
                  ></div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Career Highlights */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-primary rounded-full"></div>
            <h3 className="font-display text-2xl font-black text-foreground tracking-tight">CAREER</h3>
          </div>

          <div className="space-y-2">
            <Card className="bg-gradient-to-r from-card to-card/50 border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-primary" strokeWidth={3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted-foreground">LONGEST STREAK</div>
                      <div className="font-display text-xl font-black text-foreground">{stats.longestStreak} Games</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-card to-card/50 border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-yellow-500" strokeWidth={3} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted-foreground">TOTAL RATINGS</div>
                      <div className="font-display text-xl font-black text-foreground">{stats.totalRatings}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
