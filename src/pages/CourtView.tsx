import { useState } from 'react';
import { Run, User } from '@/types';
import { Header } from '@/components/Header';
import { QueueEntry } from '@/components/QueueEntry';
import { TeamBuilder } from '@/components/TeamBuilder';
import { NextButton } from '@/components/NextButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useQueue } from '@/hooks/useQueue';
import { ChevronRight, Trophy, X, ThumbsUp, ThumbsDown, Clock, Star, Sparkles } from 'lucide-react';

interface CourtViewProps {
  run: Run;
  onBack: () => void;
}

// Rating options
const ratingOptions = [
  { id: 'good', emoji: '👍', label: 'Good teammate', color: 'bg-green-500/20 border-green-500/50 hover:bg-green-500/30' },
  { id: 'ballhog', emoji: '👎', label: 'Ball hog / toxic', color: 'bg-red-500/20 border-red-500/50 hover:bg-red-500/30' },
  { id: 'leaves', emoji: '⏱', label: 'Leaves early', color: 'bg-yellow-500/20 border-yellow-500/50 hover:bg-yellow-500/30' },
];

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
    joinTeam,
    acceptRequest,
    advanceQueue,
    endGame,
  } = useQueue(run.id);

  const isInQueue = !!userQueueEntry;
  
  // Rating modal states
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showXPReward, setShowXPReward] = useState(false);
  const [teammateToRate, setTeammateToRate] = useState<User | null>(null);
  const [selectedRating, setSelectedRating] = useState<string | null>(null);
  const [xpEarned] = useState(50); // Base XP for completing a run

  // Handle end run - shows rating modal first
  const handleEndRun = () => {
    if (currentPlayingTeam && currentUser) {
      // Pick a random teammate (not the current user) to rate
      const teammates = currentPlayingTeam.teamMembers
        .filter(m => m.user.id !== currentUser.id)
        .map(m => m.user);
      
      if (teammates.length > 0) {
        const randomTeammate = teammates[Math.floor(Math.random() * teammates.length)];
        setTeammateToRate(randomTeammate);
        setShowRatingModal(true);
      } else {
        // No teammates to rate, just end the game
        endGame();
        setShowXPReward(true);
      }
    }
  };

  // Handle rating submission
  const handleSubmitRating = () => {
    setShowRatingModal(false);
    setSelectedRating(null);
    setTeammateToRate(null);
    endGame();
    setShowXPReward(true);
  };

  // Handle skip rating
  const handleSkipRating = () => {
    setShowRatingModal(false);
    setSelectedRating(null);
    setTeammateToRate(null);
    endGame();
    setShowXPReward(true);
  };

  // Close XP reward modal
  const handleCloseXPReward = () => {
    setShowXPReward(false);
  };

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
                  onClick={handleEndRun}
                  className="w-full max-w-sm"
                >
                  <X className="w-5 h-5 mr-2" />
                  End Run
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
                isCurrentUser={entry.captain.id === currentUser.id || entry.teamMembers.some(m => m.user.id === currentUser.id)}
                onRequestJoin={() => requestToJoin(entry.id)}
                onJoinTeam={() => joinTeam(entry.id)}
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

      {/* Rating Modal */}
      <Dialog open={showRatingModal} onOpenChange={setShowRatingModal}>
        <DialogContent className="bg-card border-border/50 max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-center">
              Rate Your Teammate
            </DialogTitle>
            <DialogDescription className="text-center">
              How was <span className="font-bold text-foreground">{teammateToRate?.name}</span>?
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            {ratingOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedRating(option.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${option.color} ${
                  selectedRating === option.id 
                    ? 'ring-2 ring-primary scale-[1.02]' 
                    : ''
                }`}
              >
                <span className="text-3xl">{option.emoji}</span>
                <span className="font-bold text-foreground">{option.label}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              variant="ghost"
              className="flex-1"
              onClick={handleSkipRating}
            >
              Skip
            </Button>
            <Button
              variant="default"
              className="flex-1"
              onClick={handleSubmitRating}
              disabled={!selectedRating}
            >
              Submit
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* XP Reward Modal */}
      <Dialog open={showXPReward} onOpenChange={setShowXPReward}>
        <DialogContent className="bg-gradient-to-br from-card to-primary/10 border-primary/30 max-w-sm">
          <div className="text-center py-6 space-y-6">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center mx-auto animate-pulse">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center border-4 border-card">
                <Star className="w-5 h-5 text-white fill-white" />
              </div>
            </div>
            
            <div>
              <h2 className="font-display text-3xl font-black text-primary mb-2">
                RUN COMPLETE!
              </h2>
              <p className="text-muted-foreground">Great game! You earned:</p>
            </div>

            <div className="bg-card/50 rounded-2xl p-6 border border-primary/20">
              <div className="font-display text-5xl font-black text-primary">
                +{xpEarned} XP
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Keep playing to level up!
              </p>
            </div>

            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={handleCloseXPReward}
            >
              Continue
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
