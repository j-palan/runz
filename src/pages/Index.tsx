import { useState } from 'react';
import { Run } from '@/types';
import { Header } from '@/components/Header';
import { CourtSelector } from '@/components/CourtSelector';
import { CourtView } from '@/pages/CourtView';

// Mock data
const mockRuns: Run[] = [
  {
    id: 'run-1',
    location: 'Student Recreation Center',
    courtName: 'Main Court',
    active: true,
    playerCount: 8,
    maxPlayers: 10,
  },
  {
    id: 'run-2',
    location: 'Student Recreation Center',
    courtName: 'Court 2',
    active: true,
    playerCount: 6,
    maxPlayers: 10,
  },
  {
    id: 'run-3',
    location: 'North Campus Gym',
    courtName: 'Full Court',
    active: false,
    playerCount: 0,
    maxPlayers: 10,
  },
];

const mockUser = {
  id: 'user-1',
  name: 'Marcus Johnson',
  email: 'marcus@university.edu',
};

const Index = () => {
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  if (selectedRun) {
    return (
      <CourtView 
        run={selectedRun} 
        onBack={() => setSelectedRun(null)} 
      />
    );
  }

  return (
    <div className="min-h-screen court-pattern">
      <Header
        title="PICKUP"
        subtitle="Find your next run"
        user={mockUser}
      />

      <main className="container max-w-lg mx-auto p-4 space-y-6">
        {/* Hero section */}
        <div className="text-center py-8 animate-slide-up">
          <h2 className="font-display text-5xl sm:text-6xl text-foreground mb-2">
            I'M <span className="text-primary">NEXT</span>
          </h2>
          <p className="text-muted-foreground max-w-xs mx-auto">
            No more arguing. No more cutting. Just tap and play.
          </p>
        </div>

        {/* Court selection */}
        <section>
          <h3 className="font-display text-xl text-foreground mb-4 px-1">
            Active Courts
          </h3>
          <CourtSelector
            runs={mockRuns}
            selectedRun={selectedRun}
            onSelectRun={setSelectedRun}
          />
        </section>
      </main>
    </div>
  );
};

export default Index;
