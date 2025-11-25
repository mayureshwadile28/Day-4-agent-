'use client';

import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useRef, useEffect } from 'react';

interface ContentSidebarProps {
    content: string;
    conversationHistory: Array<{ speaker: 'agent' | 'user', text: string, mode: string }>;
    mode: string;
    open: boolean;
}

export function ContentSidebar({ content, conversationHistory, mode, open }: ContentSidebarProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (!scrollRef.current || conversationHistory.length === 0) return;

        const container = scrollRef.current;
        // Always scroll to bottom when new message arrives
        setTimeout(() => {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth'
            });
        }, 100);
    }, [conversationHistory]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed right-0 top-0 bottom-[120px] z-20 w-full md:w-[70%] p-6 pt-24 pointer-events-none"
                >
                    <div className="pointer-events-auto h-full w-full bg-card/80 backdrop-blur-xl border-l border-primary/20 shadow-2xl rounded-l-3xl overflow-hidden flex flex-col">
                        {/* Header */}
                        <div className="p-6 border-b border-primary/10 bg-primary/5">
                            <div className="flex items-center gap-2 mb-2">
                                <span className={cn(
                                    "w-2 h-2 rounded-full",
                                    mode === 'learn' ? "bg-blue-500" :
                                        mode === 'quiz' ? "bg-purple-500" : "bg-green-500"
                                )} />
                                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                    {mode} Mode
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold text-foreground tracking-tight">
                                Course Content
                            </h2>
                        </div>

                        {/* Content Area with scroll ref */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
                            {/* Static content from JSON */}
                            <div className="prose prose-invert prose-p:text-foreground/80 prose-headings:text-foreground max-w-none mb-8">
                                {content.split('\n').map((line, i) => {
                                    if (line.startsWith('## ')) {
                                        return <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-primary">{line.replace('## ', '')}</h3>;
                                    }
                                    if (line.startsWith('- ')) {
                                        const text = line.replace('- ', '');
                                        const parts = text.split(/(\*\*.*?\*\*)/g);
                                        return (
                                            <li key={i} className="ml-4 list-disc marker:text-secondary mb-2">
                                                {parts.map((part, j) => {
                                                    if (part.startsWith('**') && part.endsWith('**')) {
                                                        return <strong key={j} className="text-secondary font-semibold">{part.slice(2, -2)}</strong>;
                                                    }
                                                    return part;
                                                })}
                                            </li>
                                        );
                                    }
                                    if (line.trim() === '') return <br key={i} />;

                                    const parts = line.split(/(\*\*.*?\*\*)/g);
                                    return (
                                        <p key={i} className="leading-relaxed mb-2">
                                            {parts.map((part, j) => {
                                                if (part.startsWith('**') && part.endsWith('**')) {
                                                    return <strong key={j} className="text-primary font-semibold">{part.slice(2, -2)}</strong>;
                                                }
                                                return part;
                                            })}
                                        </p>
                                    );
                                })}
                            </div>

                            {/* Conversation History */}
                            {conversationHistory.length > 0 && (
                                <div className="space-y-4 border-t border-secondary/20 pt-6">
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                        Session Transcript
                                    </h4>
                                    {conversationHistory.map((msg, idx) => (
                                        <div key={idx} className={cn(
                                            "p-3 rounded-lg",
                                            msg.speaker === 'agent' ? "bg-primary/10 border-l-2 border-primary" : "bg-secondary/10 border-l-2 border-secondary"
                                        )}>
                                            <div className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-60">
                                                {msg.speaker === 'agent' ? '🤖 Agent' : '👤 You'}
                                            </div>
                                            <p className="text-sm leading-relaxed">{msg.text}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer decoration */}
                        <div className="h-2 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
