import { Button } from '@/components/ui/button';
import { Hand } from 'lucide-react';

interface NextButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function NextButton({ onClick, disabled }: NextButtonProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none">
      <Button
        variant="next"
        size="xl"
        className="w-full pointer-events-auto font-display text-3xl font-black tracking-tighter shadow-2xl"
        onClick={onClick}
        disabled={disabled}
      >
        <Hand className="w-8 h-8" strokeWidth={3} />
        NEXT
      </Button>
    </div>
  );
}
