import { Brain } from 'lucide-react';

export function Header() {
    return (
        <div className="absolute top-0 left-0 w-full z-40 p-6 flex justify-center items-center pointer-events-none">
            <div className="bg-card/80 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-border flex items-center gap-3">
                <div className="bg-primary p-2 rounded-full text-primary-foreground">
                    <Brain className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">Study Walla</h1>
            </div>
        </div>
    );
}
