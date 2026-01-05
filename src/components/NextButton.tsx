import { Button } from '@/components/ui/button';
import { Hand } from 'lucide-react';

interface NextButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function NextButton({ onClick, disabled }: NextButtonProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
      <Button
        variant="next"
        size="xl"
        className="w-full"
        onClick={onClick}
        disabled={disabled}
      >
        <Hand className="w-7 h-7 mr-2" />
        I'M NEXT
      </Button>
    </div>
  );
}
