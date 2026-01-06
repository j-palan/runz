import { Run } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourtSelectorProps {
  runs: Run[];
  selectedRun: Run | null;
  onSelectRun: (run: Run) => void;
}

export function CourtSelector({ runs, selectedRun, onSelectRun }: CourtSelectorProps) {
  return (
    <div className="space-y-3 stagger-children">
      {runs.map((run) => (
        <Card 
          key={run.id}
          variant="queue"
          className={cn(
            "cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]",
            selectedRun?.id === run.id && "ring-2 ring-primary border-primary",
            run.active ? "bg-gradient-to-br from-card to-card/50" : "bg-card/30"
          )}
          onClick={() => onSelectRun(run)}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
                    run.active 
                      ? "bg-gradient-to-br from-primary to-primary/80" 
                      : "bg-muted"
                  )}>
                    {run.active ? (
                      <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
                    ) : (
                      <MapPin className="w-7 h-7 text-muted-foreground" strokeWidth={2} />
                    )}
                  </div>
                  {run.active && (
                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-black text-foreground tracking-tight">{run.courtName}</h3>
                  {run.active && (
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10">
                        <Users className="w-3 h-3 text-primary" strokeWidth={3} />
                        <span className="text-xs font-bold text-primary">{run.playerCount}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-primary">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
