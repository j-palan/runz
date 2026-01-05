import { QueueEntry, JoinRequest } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, X, UserPlus, Check, XCircle } from 'lucide-react';

interface TeamBuilderProps {
  entry: QueueEntry;
  pendingRequests: JoinRequest[];
  onLockTeam: () => void;
  onLeaveQueue: () => void;
  onAcceptRequest: (requestId: string) => void;
}

export function TeamBuilder({ 
  entry, 
  pendingRequests, 
  onLockTeam, 
  onLeaveQueue,
  onAcceptRequest 
}: TeamBuilderProps) {
  const openSlots = entry.maxSize - entry.teamMembers.length;
  const canLock = entry.teamMembers.length >= 2;

  return (
    <Card variant="team" className="animate-slide-up">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-primary">Your Team</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onLeaveQueue}
            className="text-muted-foreground hover:text-destructive"
          >
            <X className="w-4 h-4 mr-1" />
            Leave
          </Button>
        </div>
        <div className="text-sm text-muted-foreground">
          {entry.teamMembers.length} / {entry.maxSize} players
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Team members */}
        <div className="space-y-2">
          {entry.teamMembers.map((member, i) => (
            <div 
              key={member.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                {member.user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="font-medium text-foreground">{member.user.name}</div>
                {i === 0 && (
                  <div className="text-xs text-primary">Captain</div>
                )}
              </div>
            </div>
          ))}

          {/* Empty slots */}
          {Array.from({ length: openSlots }).map((_, i) => (
            <div 
              key={`empty-${i}`}
              className="flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-muted"
            >
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="text-muted-foreground">Waiting for player...</div>
            </div>
          ))}
        </div>

        {/* Join requests */}
        {pendingRequests.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-border">
            <div className="text-sm font-medium text-foreground">Join Requests</div>
            {pendingRequests.map((request) => (
              <div 
                key={request.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                  {request.user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground">{request.user.name}</div>
                  <div className="text-xs text-muted-foreground">wants to join</div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="icon" 
                    variant="ghost"
                    className="w-9 h-9 text-success hover:bg-success/20"
                    onClick={() => onAcceptRequest(request.id)}
                  >
                    <Check className="w-5 h-5" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="ghost"
                    className="w-9 h-9 text-destructive hover:bg-destructive/20"
                  >
                    <XCircle className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lock team button */}
        {!entry.locked && (
          <Button 
            variant={canLock ? "locked" : "secondary"}
            size="lg"
            className="w-full"
            disabled={!canLock}
            onClick={onLockTeam}
          >
            <Lock className="w-5 h-5 mr-2" />
            {canLock ? "Lock Team" : `Need ${2 - entry.teamMembers.length} more`}
          </Button>
        )}

        {entry.locked && (
          <div className="text-center py-4 rounded-lg bg-success/10 border border-success/30">
            <Lock className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="font-display text-xl text-success">TEAM LOCKED</div>
            <div className="text-sm text-muted-foreground mt-1">You're ready to play!</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
