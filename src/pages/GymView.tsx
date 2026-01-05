import { Run } from '@/types';
import { Header } from '@/components/Header';
import { CourtSelector } from '@/components/CourtSelector';
import { CourtView } from '@/pages/CourtView';
import { useState } from 'react';

interface GymViewProps {
  gym: 'PAC' | 'CIF';
  onBack: () => void;
}

// Generate court data based on gym
function getCourtsForGym(gym: 'PAC' | 'CIF'): Run[] {
  if (gym === 'PAC') {
    return [
      // Main courts
      {
        id: 'pac-main-1',
        location: 'PAC',
        courtName: 'Main Court 1',
        active: true,
        playerCount: 8,
        maxPlayers: 10,
      },
      {
        id: 'pac-main-2',
        location: 'PAC',
        courtName: 'Main Court 2',
        active: true,
        playerCount: 6,
        maxPlayers: 10,
      },
      // Side courts
      {
        id: 'pac-side-1',
        location: 'PAC',
        courtName: 'Side Court 1',
        active: false,
        playerCount: 0,
        maxPlayers: 10,
      },
      {
        id: 'pac-side-2',
        location: 'PAC',
        courtName: 'Side Court 2',
        active: false,
        playerCount: 0,
        maxPlayers: 10,
      },
      {
        id: 'pac-side-3',
        location: 'PAC',
        courtName: 'Side Court 3',
        active: false,
        playerCount: 0,
        maxPlayers: 10,
      },
      {
        id: 'pac-side-4',
        location: 'PAC',
        courtName: 'Side Court 4',
        active: false,
        playerCount: 0,
        maxPlayers: 10,
      },
    ];
  } else {
    // CIF - 3 gyms numbered 1-3
    return [
      {
        id: 'cif-gym-1',
        location: 'CIF',
        courtName: 'Gym 1',
        active: true,
        playerCount: 10,
        maxPlayers: 10,
      },
      {
        id: 'cif-gym-2',
        location: 'CIF',
        courtName: 'Gym 2',
        active: true,
        playerCount: 4,
        maxPlayers: 10,
      },
      {
        id: 'cif-gym-3',
        location: 'CIF',
        courtName: 'Gym 3',
        active: false,
        playerCount: 0,
        maxPlayers: 10,
      },
    ];
  }
}

const mockUser = {
  id: 'user-1',
  name: 'Marcus Johnson',
  email: 'marcus@university.edu',
};

export function GymView({ gym, onBack }: GymViewProps) {
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const courts = getCourtsForGym(gym);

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
        title={gym}
        subtitle="Select a court"
        user={mockUser}
        showBack
        onBack={onBack}
      />

      <main className="container max-w-lg mx-auto p-4 space-y-6">
        <section>
          <h3 className="font-display text-xl text-foreground mb-4 px-1">
            {gym === 'PAC' ? 'Main Courts' : 'Gyms'}
          </h3>
          <CourtSelector
            runs={gym === 'PAC' ? courts.slice(0, 2) : courts}
            selectedRun={selectedRun}
            onSelectRun={setSelectedRun}
          />
        </section>

        {gym === 'PAC' && (
          <section>
            <h3 className="font-display text-xl text-foreground mb-4 px-1">
              Side Courts
            </h3>
            <CourtSelector
              runs={courts.slice(2)}
              selectedRun={selectedRun}
              onSelectRun={setSelectedRun}
            />
          </section>
        )}
      </main>
    </div>
  );
}
