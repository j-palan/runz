import { useState } from 'react';
import { Run } from '@/types';
import { Header } from '@/components/Header';
import { QueueEntry } from '@/components/QueueEntry';
import { TeamBuilder } from '@/components/TeamBuilder';
import { NextButton } from '@/components/NextButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useQueue } from '@/hooks/useQueue';
import { ChevronRight, Trophy, X } from 'lucide-react';

interface CourtViewProps {
  run: Run;
  onBack: () => void;
}

export function CourtView({ run, onBack }: CourtViewProps) {
  const {
    queue,
    currentUser,
    userQueueEntry,
    pendingRequests,
    currentPlayingTeam,
    isOnPlayingTeam,
    claimNext,
    leaveQueue,
    lockTeam,
    requestToJoin,
    acceptRequest,
    advanceQueue,
    endGame,
  } = useQueue(run.id);

  const isInQueue = !!userQueueEntry;

  if (!currentUser) {
    return (
      <div className="min-h-screen court-pattern">
        <Header
          title={run.courtName}
          subtitle={run.location}
          showBack
          onBack={onBack}
        />
        <main className="container max-w-lg mx-auto p-4">
          <div className="text-center py-12 text-muted-foreground">
            <div className="text-lg">Please log in to view this court</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 court-pattern">
      <Header
        title={run.courtName}
        subtitle={run.location}
        user={currentUser}
        showBack
        onBack={onBack}
      />

      <main className="container max-w-lg mx-auto p-4 space-y-6">
        {/* Current game status */}
        {currentPlayingTeam ? (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium">Game in progress</span>
              </div>
            </div>

            {/* Currently playing team card */}
            <Card variant="locked" className="border-2 border-primary/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {currentPlayingTeam.captain.name.split(' ')[0]}'s Team
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Currently playing
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  {currentPlayingTeam.teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-medium text-secondary-foreground border-2 border-background"
                      title={member.user.name}
                    >
                      {member.user.name.charAt(0)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* End Game button - only visible to players on the current team */}
            {isOnPlayingTeam && (
              <div className="flex justify-center">
                <Button 
                  variant="destructive" 
                  size="lg"
                  onClick={endGame}
                  className="w-full max-w-sm"
                >
                  <X className="w-5 h-5 mr-2" />
                  End Game
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground">
              <span className="text-sm font-medium">No game in progress</span>
            </div>
          </div>
        )}

        {/* Team builder (if in queue) */}
        {userQueueEntry && (
          <TeamBuilder
            entry={userQueueEntry}
            pendingRequests={pendingRequests}
            onLockTeam={lockTeam}
            onLeaveQueue={leaveQueue}
            onAcceptRequest={acceptRequest}
          />
        )}

        {/* Queue */}
        <div className="space-y-4">
          <h2 className="font-display text-xl text-foreground px-1">
            Queue ({queue.length} {queue.length === 1 ? 'team' : 'teams'})
          </h2>
          
          <div className="space-y-3 stagger-children">
            {queue.map((entry, index) => (
              <QueueEntry
                key={entry.id}
                entry={entry}
                position={index}
                isCurrentUser={entry.captain.id === currentUser.id}
                onRequestJoin={() => requestToJoin(entry.id)}
              />
            ))}
          </div>

          {queue.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <div className="text-lg">No teams waiting</div>
              <div className="text-sm">Be the first to claim next!</div>
            </div>
          )}
        </div>
      </main>

      {/* Next button (only if not in queue) */}
      {!isInQueue && (
        <NextButton onClick={claimNext} />
      )}
    </div>
  );
}
