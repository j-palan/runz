import { QueueEntry as QueueEntryType } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Users, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QueueEntryProps {
  entry: QueueEntryType;
  position: number;
  isCurrentUser: boolean;
  onRequestJoin?: () => void;
  onJoinTeam?: () => void;
}

export function QueueEntry({ entry, position, isCurrentUser, onRequestJoin, onJoinTeam }: QueueEntryProps) {
  const openSlots = entry.maxSize - entry.teamMembers.length;
  const waitTime = Math.floor((Date.now() - entry.createdAt.getTime()) / 1000 / 60);

  return (
    <Card 
      variant={entry.locked ? "locked" : "queue"}
      className={cn(
        "transition-all duration-300 hover:scale-[1.01]",
        position === 0 && "ring-2 ring-primary shadow-xl"
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            {/* Position badge */}
            <div className={cn(
              "relative w-14 h-14 rounded-2xl flex items-center justify-center font-display text-3xl font-black shadow-lg",
              position === 0 
                ? "bg-gradient-to-br from-primary to-primary/80 text-white" 
                : "bg-secondary text-secondary-foreground"
            )}>
              {position === 0 ? 'UP' : position + 1}
              {position === 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
              )}
            </div>

            {/* Team info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display text-xl font-black text-foreground tracking-tight">
                  {entry.captain.name.split(' ')[0].toUpperCase()}
                </span>
                {entry.locked && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10">
                    <Lock className="w-3 h-3 text-success" strokeWidth={3} />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10">
                  <Users className="w-3 h-3 text-primary" strokeWidth={3} />
                  <span className="text-xs font-bold text-primary">
                    {entry.teamMembers.length}/{entry.maxSize}
                  </span>
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted">
                  <Clock className="w-3 h-3 text-muted-foreground" strokeWidth={3} />
                  <span className="text-xs font-bold text-muted-foreground">{waitTime}m</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action button for non-locked teams */}
          {!entry.locked && openSlots > 0 && !isCurrentUser && (
            openSlots === 1 && onJoinTeam ? (
              <Button 
                variant="next" 
                size="sm"
                onClick={onJoinTeam}
                className="font-bold px-4"
              >
                JOIN
              </Button>
            ) : (
              <Button 
                variant="action" 
                size="sm"
                onClick={onRequestJoin}
                className="font-bold"
              >
                +{openSlots}
              </Button>
            )
          )}
        </div>

        {/* Team members - visual avatars */}
        <div className="flex gap-2">
          {entry.teamMembers.map((member, i) => (
            <div
              key={member.id}
              className="relative w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-sm font-black text-primary border-2 border-primary/30 shadow-md"
              title={member.user.name}
            >
              {member.user.name.charAt(0)}
              {i === 0 && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-primary rounded-full border-2 border-card"></div>
              )}
            </div>
          ))}
          {Array.from({ length: openSlots }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="w-11 h-11 rounded-full border-2 border-dashed border-muted flex items-center justify-center text-muted-foreground text-xs font-bold opacity-40"
            >
              ?
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
