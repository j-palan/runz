import { Header } from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { User } from '@/types';
import { Users, MapPin, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock active players data - will be replaced with real data from queues
const mockActivePlayers: Array<{
  user: User;
  gym: string;
  court: string;
  playingSince: Date;
}> = [
  {
    user: { id: 'user-1', name: 'DeShawn Williams', email: 'deshawn@university.edu' },
    gym: 'PAC',
    court: 'Main Court 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    user: { id: 'user-2', name: 'Tyler Chen', email: 'tyler@university.edu' },
    gym: 'PAC',
    court: 'Main Court 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    user: { id: 'user-3', name: 'Jamal Brown', email: 'jamal@university.edu' },
    gym: 'PAC',
    court: 'Main Court 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    user: { id: 'user-4', name: 'Chris Davis', email: 'chris@university.edu' },
    gym: 'PAC',
    court: 'Main Court 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    user: { id: 'user-5', name: 'Andre Thompson', email: 'andre@university.edu' },
    gym: 'PAC',
    court: 'Main Court 2',
    playingSince: new Date(Date.now() - 1000 * 60 * 20),
  },
  {
    user: { id: 'user-6', name: 'Marcus Johnson', email: 'marcus@university.edu' },
    gym: 'PAC',
    court: 'Main Court 2',
    playingSince: new Date(Date.now() - 1000 * 60 * 20),
  },
  {
    user: { id: 'user-7', name: 'Jordan Smith', email: 'jordan@university.edu' },
    gym: 'CIF',
    court: 'Gym 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 25),
  },
  {
    user: { id: 'user-8', name: 'Alex Rodriguez', email: 'alex@university.edu' },
    gym: 'CIF',
    court: 'Gym 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 25),
  },
  {
    user: { id: 'user-9', name: 'Sam Wilson', email: 'sam@university.edu' },
    gym: 'CIF',
    court: 'Gym 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 25),
  },
  {
    user: { id: 'user-10', name: 'Mike Taylor', email: 'mike@university.edu' },
    gym: 'CIF',
    court: 'Gym 1',
    playingSince: new Date(Date.now() - 1000 * 60 * 25),
  },
  {
    user: { id: 'user-11', name: 'Kevin Lee', email: 'kevin@university.edu' },
    gym: 'CIF',
    court: 'Gym 2',
    playingSince: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    user: { id: 'user-12', name: 'Ryan Martinez', email: 'ryan@university.edu' },
    gym: 'CIF',
    court: 'Gym 2',
    playingSince: new Date(Date.now() - 1000 * 60 * 10),
  },
];

// Group players by gym
const playersByGym = mockActivePlayers.reduce((acc, player) => {
  if (!acc[player.gym]) {
    acc[player.gym] = [];
  }
  acc[player.gym].push(player);
  return acc;
}, {} as Record<string, typeof mockActivePlayers>);

export function ActivePlayers() {
  const { user } = useAuth();

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1m ago';
    return `${minutes}m ago`;
  };

  return (
    <div className="min-h-screen court-pattern pb-20">
      <Header
        title="ACTIVE PLAYERS"
        user={user || undefined}
        showBack={false}
      />

      <main className="container max-w-lg mx-auto p-6 space-y-6">
        {/* Total count */}
        <div className="text-center py-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20">
            <Users className="w-5 h-5 text-primary" strokeWidth={3} />
            <span className="font-display text-2xl font-black text-primary">
              {mockActivePlayers.length}
            </span>
            <span className="text-sm font-bold text-primary">PLAYING NOW</span>
          </div>
        </div>

        {/* PAC Players */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-primary rounded-full"></div>
            <h3 className="font-display text-2xl font-black text-foreground tracking-tight">PAC</h3>
            <div className="px-2 py-1 rounded-full bg-primary/10">
              <span className="text-xs font-bold text-primary">
                {playersByGym['PAC']?.length || 0}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {playersByGym['PAC']?.map((player) => (
              <Card key={player.user.id} className="bg-gradient-to-br from-card to-card/50 border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/30">
                        <span className="font-display text-xl font-black text-primary">
                          {player.user.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-display text-lg font-black text-foreground tracking-tight">
                          {player.user.name}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" strokeWidth={3} />
                            <span className="font-bold">{player.court}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" strokeWidth={3} />
                            <span className="font-bold">{formatTime(player.playingSince)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CIF Players */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-primary rounded-full"></div>
            <h3 className="font-display text-2xl font-black text-foreground tracking-tight">CIF</h3>
            <div className="px-2 py-1 rounded-full bg-primary/10">
              <span className="text-xs font-bold text-primary">
                {playersByGym['CIF']?.length || 0}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {playersByGym['CIF']?.map((player) => (
              <Card key={player.user.id} className="bg-gradient-to-br from-card to-card/50 border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/30">
                        <span className="font-display text-xl font-black text-primary">
                          {player.user.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-display text-lg font-black text-foreground tracking-tight">
                          {player.user.name}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" strokeWidth={3} />
                            <span className="font-bold">{player.court}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" strokeWidth={3} />
                            <span className="font-bold">{formatTime(player.playingSince)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {mockActivePlayers.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <div className="text-lg font-bold">No active players</div>
            <div className="text-sm">Check back when games are in progress</div>
          </div>
        )}
      </main>
    </div>
  );
}
