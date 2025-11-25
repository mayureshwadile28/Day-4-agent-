'use client';

import { useEffect, useState } from 'react';
import { useLocalParticipant, useRoomContext } from '@livekit/components-react';
import { RoomEvent, TranscriptionSegment, Participant } from 'livekit-client';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface LiveTranscriptionProps {
    sidebarOpen?: boolean;
}

export function LiveTranscription({ sidebarOpen = false }: LiveTranscriptionProps) {
    const room = useRoomContext();
    const { localParticipant } = useLocalParticipant();
    const [transcription, setTranscription] = useState<string>('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    useEffect(() => {
        if (!room || !localParticipant) return;

        const handleTranscription = (
            segments: TranscriptionSegment[],
            participant?: Participant,
            publication?: any
        ) => {
            if (participant === localParticipant) {
                const text = segments.map((s) => s.text).join(' ');
                setTranscription(text);
                setIsSpeaking(true);

                // Clear after silence (simple heuristic, or rely on final event)
                if (segments.some(s => s.final)) {
                    // Maybe keep it for a moment?
                    setTimeout(() => setIsSpeaking(false), 2000);
                }
            }
        };

        room.on(RoomEvent.TranscriptionReceived, handleTranscription);
        return () => {
            room.off(RoomEvent.TranscriptionReceived, handleTranscription);
        };
    }, [room, localParticipant]);

    return (
        <AnimatePresence>
            {(isSpeaking || transcription) && (
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95, x: '-50%' }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        x: sidebarOpen ? 'calc(-50% - 35vw)' : '-50%' // Shift to center of left 30%
                    }}
                    exit={{ opacity: 0, y: -10, scale: 0.95, x: '-50%' }}
                    transition={{ type: "spring", bounce: 0.2 }}
                    className="pointer-events-none absolute bottom-36 left-1/2 z-40 w-full max-w-xl px-4"
                >
                    <div className="bg-card/80 backdrop-blur-md border border-primary/20 shadow-2xl rounded-2xl p-4 text-center">
                        <p className="text-lg font-medium text-foreground/90 leading-relaxed">
                            {transcription || "Listening..."}
                            <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-primary animate-pulse" />
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
