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
}

export function QueueEntry({ entry, position, isCurrentUser, onRequestJoin }: QueueEntryProps) {
  const openSlots = entry.maxSize - entry.teamMembers.length;
  const waitTime = Math.floor((Date.now() - entry.createdAt.getTime()) / 1000 / 60);

  return (
    <Card 
      variant={entry.locked ? "locked" : "queue"}
      className={cn(
        "transition-all duration-300",
        position === 0 && "ring-2 ring-primary/50"
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Position badge */}
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center font-display text-2xl",
              position === 0 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-secondary-foreground"
            )}>
              {position === 0 ? 'UP' : position + 1}
            </div>

            {/* Team info */}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">
                  {entry.captain.name.split(' ')[0]}'s Team
                </span>
                {entry.locked && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/20 text-success text-xs font-medium">
                    <Lock className="w-3 h-3" />
                    Locked
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {entry.teamMembers.length}/{entry.maxSize}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {waitTime}m
                </span>
              </div>
            </div>
          </div>

          {/* Action button for non-locked teams */}
          {!entry.locked && openSlots > 0 && !isCurrentUser && (
            <Button 
              variant="action" 
              size="sm"
              onClick={onRequestJoin}
            >
              Join ({openSlots} open)
            </Button>
          )}
        </div>

        {/* Team members */}
        <div className="flex gap-2 mt-4">
          {entry.teamMembers.map((member, i) => (
            <div
              key={member.id}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-medium text-secondary-foreground border-2 border-background"
              title={member.user.name}
            >
              {member.user.name.charAt(0)}
            </div>
          ))}
          {Array.from({ length: openSlots }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="w-10 h-10 rounded-full border-2 border-dashed border-muted flex items-center justify-center text-muted-foreground"
            >
              ?
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
