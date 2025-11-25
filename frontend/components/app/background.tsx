'use client';

export function Background() {
    return (
        <div className="fixed inset-0 -z-10 h-full w-full bg-background overflow-hidden">
            {/* Deep space gradient base */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(var(--primary),0.15),rgba(255,255,255,0))]" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(var(--foreground),0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--foreground),0.05)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            {/* Secondary ambient glow */}
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(circle_800px_at_50%_-300px,rgba(var(--secondary),0.15),transparent)]" />

            {/* Subtle noise texture for realism */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
