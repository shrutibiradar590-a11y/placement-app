import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TopBar } from '../components/layout/TopBar';
import { ContextHeader } from '../components/layout/ContextHeader';

const features = [
  {
    icon: Code,
    title: 'Practice Problems',
    description: 'Solve curated coding problems to sharpen your skills.',
  },
  {
    icon: Video,
    title: 'Mock Interviews',
    description: 'Practice with realistic interview scenarios and feedback.',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description: 'Monitor your improvement with detailed analytics.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <TopBar step={1} totalSteps={10} status="in-progress" />
      
      <ContextHeader
        title="Ace Your Placement"
        subtitle="Practice, assess, and prepare for your dream job"
      />
      
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-foreground tracking-tight mb-6">
            Ace Your Placement
          </h1>
          <p className="text-xl text-muted max-w-text mx-auto mb-10 leading-relaxed">
            Practice, assess, and prepare for your dream job with our comprehensive platform.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
        </section>

        {/* Features Grid */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-card border border-border rounded-lg p-8 text-center transition-all duration-200 hover:border-accent"
                >
                  <div className="h-14 w-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} KodNest Premium. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
