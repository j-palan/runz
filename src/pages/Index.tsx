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

      <main className="container max-w-lg mx-auto p-6 space-y-8">
        {/* Hero section */}
        <div className="text-center py-12 animate-slide-up">
          <div className="relative inline-block">
            <h2 className="font-display text-7xl sm:text-8xl font-black text-white mb-4 tracking-tighter">
              I GOT
            </h2>
            <div className="relative">
              <h2 className="font-display text-7xl sm:text-8xl font-black text-primary tracking-tighter">
                NEXT
              </h2>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/50"></div>
            </div>
          </div>
        </div>

        {/* Gym selection */}
        <section className="space-y-4">
          <div className="space-y-4">
            {/* PAC Card */}
            <Card 
              variant="queue"
              className="cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-primary active:scale-[0.98] bg-gradient-to-br from-card to-card/50"
              onClick={() => setSelectedGym('PAC')}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                        <Building2 className="w-9 h-9 text-white" strokeWidth={2.5} />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-black text-foreground tracking-tight">PAC</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                          <span className="text-xs font-bold text-primary">2</span>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted">
                          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></div>
                          <span className="text-xs font-bold text-muted-foreground">4</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-primary">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CIF Card */}
            <Card 
              variant="queue"
              className="cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-primary active:scale-[0.98] bg-gradient-to-br from-card to-card/50"
              onClick={() => setSelectedGym('CIF')}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                        <Building2 className="w-9 h-9 text-white" strokeWidth={2.5} />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-black text-foreground tracking-tight">CIF</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                          <span className="text-xs font-bold text-primary">3</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-primary">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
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
