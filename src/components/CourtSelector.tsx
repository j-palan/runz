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
            "cursor-pointer transition-all duration-300",
            selectedRun?.id === run.id && "ring-2 ring-primary border-primary/50"
          )}
          onClick={() => onSelectRun(run)}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-14 h-14 rounded-xl flex items-center justify-center",
                  run.active ? "bg-primary/20" : "bg-muted"
                )}>
                  {run.active ? (
                    <Flame className="w-7 h-7 text-primary" />
                  ) : (
                    <MapPin className="w-7 h-7 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-xl text-foreground">{run.courtName}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {run.location}
                  </div>
                </div>
              </div>

              <div className="text-right">
                {run.active ? (
                  <>
                    <div className="flex items-center gap-1 text-primary font-semibold">
                      <Users className="w-4 h-4" />
                      {run.playerCount}
                    </div>
                    <div className="text-xs text-muted-foreground">playing now</div>
                  </>
                ) : (
                  <div className="text-muted-foreground text-sm">No active run</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
