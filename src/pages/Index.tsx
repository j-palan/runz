import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Building2 } from 'lucide-react';
import { GymView } from '@/pages/GymView';

type Gym = 'PAC' | 'CIF' | null;

const Index = () => {
  const { user } = useAuth();
  const [selectedGym, setSelectedGym] = useState<Gym>(null);

  if (selectedGym) {
    return (
      <GymView 
        gym={selectedGym} 
        onBack={() => setSelectedGym(null)} 
      />
    );
  }

  return (
    <div className="min-h-screen court-pattern">
      <Header
        title="RUNZ"
        subtitle="Find your next run"
        user={user || undefined}
      />

      <main className="container max-w-lg mx-auto p-4 space-y-6">
        {/* Hero section */}
        <div className="text-center py-8 animate-slide-up">
          <h2 className="font-display text-5xl sm:text-6xl text-foreground mb-2">
            I GOT<span className="text-primary"> NEXT</span>
          </h2>
          <div className="text-muted-foreground max-w-xs mx-auto space-y-1">
            <p>No more arguing. No more cutting.</p>
            <p>Just tap and play.</p>
          </div>
        </div>

        {/* Gym selection */}
        <section>
          <h3 className="font-display text-xl text-foreground mb-4 px-1">
            Select a Gym
          </h3>
          <div className="space-y-3">
            <Card 
              variant="queue"
              className="cursor-pointer transition-all duration-300 hover:ring-2 hover:ring-primary hover:border-primary/50"
              onClick={() => setSelectedGym('PAC')}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-primary/20">
                    <Building2 className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground">PAC</h3>
                    <div className="text-sm text-muted-foreground">
                      2 main courts • 4 side courts
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card 
              variant="queue"
              className="cursor-pointer transition-all duration-300 hover:ring-2 hover:ring-primary hover:border-primary/50"
              onClick={() => setSelectedGym('CIF')}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-primary/20">
                    <Building2 className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground">CIF</h3>
                    <div className="text-sm text-muted-foreground">
                      3 gyms
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
