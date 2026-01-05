import { useState } from 'react';
import { Run } from '@/types';
import { Header } from '@/components/Header';
import { QueueEntry } from '@/components/QueueEntry';
import { TeamBuilder } from '@/components/TeamBuilder';
import { NextButton } from '@/components/NextButton';
import { Button } from '@/components/ui/button';
import { useQueue } from '@/hooks/useQueue';
import { ChevronRight } from 'lucide-react';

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
    claimNext,
    leaveQueue,
    lockTeam,
    requestToJoin,
    acceptRequest,
    advanceQueue,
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
        <div className="text-center py-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium">Game in progress</span>
          </div>
        </div>

        {/* Host controls (demo) */}
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            size="sm"
            onClick={advanceQueue}
            className="text-muted-foreground"
          >
            Advance Queue <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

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
