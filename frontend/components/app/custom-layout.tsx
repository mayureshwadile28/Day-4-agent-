import React, { useMemo } from 'react';
import { Track } from 'livekit-client';
import { AnimatePresence, motion } from 'motion/react';
import {
    BarVisualizer,
    type TrackReference,
    VideoTrack,
    useLocalParticipant,
    useTracks,
    useVoiceAssistant,
} from '@livekit/components-react';
import { cn } from '@/lib/utils';
import { Brain } from 'lucide-react';

const MotionContainer = motion.create('div');

export function useLocalTrackRef(source: Track.Source) {
    const { localParticipant } = useLocalParticipant();
    const publication = localParticipant.getTrackPublication(source);
    const trackRef = useMemo<TrackReference | undefined>(
        () => (publication ? { source, participant: localParticipant, publication } : undefined),
        [source, publication, localParticipant]
    );
    return trackRef;
}

interface CustomLayoutProps {
    chatOpen: boolean;
    sidebarOpen: boolean;
}

export function CustomLayout({ chatOpen, sidebarOpen }: CustomLayoutProps) {
    const {
        state: agentState,
        audioTrack: agentAudioTrack,
        videoTrack: agentVideoTrack,
    } = useVoiceAssistant();
    const [screenShareTrack] = useTracks([Track.Source.ScreenShare]);
    const cameraTrack: TrackReference | undefined = useLocalTrackRef(Track.Source.Camera);

    const isCameraEnabled = cameraTrack && !cameraTrack.publication.isMuted;
    const isScreenShareEnabled = screenShareTrack && !screenShareTrack.publication.isMuted;

    const isAvatar = agentVideoTrack !== undefined;

    return (
        <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
            {/* Main Agent Container */}
            <motion.div
                className="relative flex flex-col items-center gap-8"
                initial={{ opacity: 0, scale: 0.9, x: 0 }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    x: sidebarOpen ? '-35vw' : 0
                }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.15, damping: 20 }}
            >
                {/* Agent Visualizer Console */}
                <div className="relative group">
                    {/* Outer Glow Rings */}
                    <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse" />
                    <div className="absolute -inset-8 bg-secondary/10 rounded-full blur-2xl animate-spin-slow" />

                    {/* Main Circle */}
                    <div className="relative h-72 w-72 rounded-full bg-card/50 backdrop-blur-3xl border border-primary/20 shadow-[0_0_60px_-15px_rgba(var(--primary),0.4)] flex items-center justify-center overflow-hidden ring-1 ring-white/10">
                        {!isAvatar && (
                            <div className="relative w-full h-full flex items-center justify-center">
                                {/* Inner decorative circle */}
                                <div className="absolute inset-4 border border-primary/10 rounded-full" />

                                <BarVisualizer
                                    barCount={7}
                                    state={agentState}
                                    options={{ minHeight: 30, maxHeight: 80 }}
                                    trackRef={agentAudioTrack}
                                    className="flex h-full w-full items-center justify-center gap-3"
                                >
                                    <span className="w-4 bg-primary rounded-full transition-all duration-200 ease-in-out data-[lk-highlighted=true]:h-40 data-[lk-highlighted=true]:bg-secondary data-[lk-muted=true]:h-6 data-[lk-muted=true]:bg-primary/30" />
                                </BarVisualizer>
                            </div>
                        )}

                        {isAvatar && (
                            <VideoTrack
                                trackRef={agentVideoTrack}
                                className="h-full w-full object-cover"
                            />
                        )}
                    </div>

                    {/* Status Badge */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur px-5 py-2 rounded-full shadow-lg border border-primary/20 flex items-center gap-2.5">
                        <div className={cn(
                            "w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor]",
                            agentState === 'speaking' ? "bg-secondary animate-pulse" : "bg-primary"
                        )} />
                        <span className="text-sm font-semibold text-foreground/80 uppercase tracking-widest">
                            {agentState === 'speaking' ? 'Speaking' : 'Listening'}
                        </span>
                    </div>
                </div>

                {/* User Camera (Floating) */}
                <AnimatePresence>
                    {(isCameraEnabled || isScreenShareEnabled) && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8, x: 50 }}
                            className="absolute -right-48 top-10 h-40 w-40 rounded-full overflow-hidden border-4 border-card shadow-2xl ring-2 ring-primary/20"
                        >
                            <VideoTrack
                                trackRef={cameraTrack || screenShareTrack}
                                className="h-full w-full object-cover bg-muted"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
