import { Background } from '@/components/app/background';
import { Button } from '@/components/livekit/button';
import { Brain, Sparkles, Zap, BookOpen } from 'lucide-react';

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-background text-foreground">
      <Background />

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center gap-12 px-4">
        {/* Logo - Redesigned without clipping issues */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-150 animate-pulse" />

          {/* Brain icon container */}
          <div className="relative bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-md border-2 border-primary/30 p-12 rounded-3xl shadow-2xl">
            <Brain className="w-24 h-24 text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />

            {/* Decorative elements - positioned safely inside */}
            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-secondary animate-pulse" />
            <Zap className="absolute bottom-4 left-4 w-5 h-5 text-primary/60 animate-bounce" style={{ animationDelay: '0.2s' }} />
            <BookOpen className="absolute top-1/2 left-2 w-5 h-5 text-secondary/60 animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>

        {/* Brand Name */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient">
              Study Walla
            </span>
          </h1>
          <p className="text-muted-foreground text-xl md:text-2xl font-medium tracking-wide max-w-2xl mx-auto leading-relaxed">
            Master programming concepts through interactive{' '}
            <span className="text-primary font-semibold">Learn</span>,{' '}
            <span className="text-secondary font-semibold">Quiz</span>, and{' '}
            <span className="text-primary font-semibold">Teach-back</span> modes
          </p>
        </div>

        {/* Start Button */}
        <Button
          variant="primary"
          size="lg"
          onClick={onStartCall}
          className="group relative h-20 px-16 text-2xl font-bold rounded-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 shadow-[0_0_40px_-10px_rgba(var(--primary),0.8)] border-none transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_60px_-5px_rgba(var(--primary),1)]"
        >
          <span className="relative z-10">{startButtonText}</span>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
        </Button>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            🎯 Active Recall
          </div>
          <div className="px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium text-secondary">
            🧠 Adaptive Learning
          </div>
          <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            📊 Track Progress
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-6 text-xs text-muted-foreground/40 uppercase tracking-widest">
        Powered by LiveKit • Murf AI • Google Gemini
      </div>
    </div>
  );
};
