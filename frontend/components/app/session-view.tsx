'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { AppConfig } from '@/app-config';
import { ChatTranscript } from '@/components/app/chat-transcript';
import { PreConnectMessage } from '@/components/app/preconnect-message';
import { CustomLayout } from '@/components/app/custom-layout';
import { LiveTranscription } from '@/components/app/live-transcription';
import { ContentSidebar } from '@/components/app/content-sidebar';
import { Background } from '@/components/app/background';
import { Header } from '@/components/app/header';
import {
  AgentControlBar,
  type ControlBarControls,
} from '@/components/livekit/agent-control-bar/agent-control-bar';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useConnectionTimeout } from '@/hooks/useConnectionTimout';
import { useDebugMode } from '@/hooks/useDebug';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../livekit/scroll-area/scroll-area';
import { useRoomContext } from '@livekit/components-react';
import { RoomEvent } from 'livekit-client';

const MotionBottom = motion.create('div');

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';
const BOTTOM_VIEW_MOTION_PROPS = {
  variants: {
    visible: {
      opacity: 1,
      translateY: '0%',
    },
    hidden: {
      opacity: 0,
      translateY: '100%',
    },
  },
  initial: 'hidden',
  animate: 'visible',
  exit: 'hidden',
  transition: {
    duration: 0.2,
    ease: 'easeOut' as const,
  },
};

interface FadeProps {
  top?: boolean;
  bottom?: boolean;
  className?: string;
}

export function Fade({ top = false, bottom = false, className }: FadeProps) {
  return (
    <div
      className={cn(
        'pointer-events-none h-12 bg-gradient-to-b from-background to-transparent',
        top && 'bg-gradient-to-b',
        bottom && 'bg-gradient-to-t',
        className
      )}
    />
  );
}
interface SessionViewProps {
  appConfig: AppConfig;
}

export const SessionView = ({
  appConfig,
  ...props
}: React.ComponentProps<'section'> & SessionViewProps) => {
  useConnectionTimeout(200_000);
  useDebugMode({ enabled: IN_DEVELOPMENT });

  const room = useRoomContext();
  const messages = useChatMessages();
  const [chatOpen, setChatOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // State for dynamic content
  const [mode, setMode] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [conversationHistory, setConversationHistory] = useState<Array<{ speaker: 'agent' | 'user', text: string, mode: string }>>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const controls: ControlBarControls = {
    leave: true,
    microphone: true,
    chat: appConfig.supportsChatInput,
    camera: appConfig.supportsVideoInput,
    screenShare: appConfig.supportsVideoInput,
  };

  useEffect(() => {
    const lastMessage = messages.at(-1);
    const lastMessageIsLocal = lastMessage?.from?.isLocal === true;

    if (scrollAreaRef.current && lastMessageIsLocal) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  // Listen for state updates from backend
  useEffect(() => {
    if (!room) return;

    const handleData = (payload: Uint8Array, participant: any, kind: any) => {
      try {
        const str = new TextDecoder().decode(payload);
        const msg = JSON.parse(str);
        if (msg.type === 'STATE_UPDATE') {
          setMode(msg.data.mode);
          setContent(msg.data.content);
          // Don't reset history on mode change - just add a separator
          setConversationHistory(prev => [
            ...prev,
            { speaker: 'agent', text: `--- Switched to ${msg.data.mode} mode ---`, mode: msg.data.mode }
          ]);
          // Open sidebar for learn, quiz, teach_back modes if content exists
          if (['learn', 'quiz', 'teach_back'].includes(msg.data.mode) && msg.data.content) {
            setSidebarOpen(true);
          } else {
            setSidebarOpen(false);
          }
        }
      } catch (e) {
        // Ignore non-JSON data
      }
    };

    room.on(RoomEvent.DataReceived, handleData);
    return () => {
      room.off(RoomEvent.DataReceived, handleData);
    };
  }, [room]);

  // Listen for agent transcription
  useEffect(() => {
    if (!room) return;

    const handleTranscription = (
      segments: TranscriptionSegment[],
      participant?: Participant,
      publication?: any
    ) => {
      // Only capture agent speech (not local participant)
      if (participant && !participant.isLocal) {
        const text = segments.map((s) => s.text).join(' ');
        // Show ALL segments immediately for better sync (not just final)
        setConversationHistory(prev => {
          // If last message is from agent, update it; otherwise append
          if (prev.length > 0 && prev[prev.length - 1].speaker === 'agent' && prev[prev.length - 1].mode === mode) {
            // Update the last agent message
            const updated = [...prev];
            updated[updated.length - 1] = { speaker: 'agent', text, mode };
            return updated;
          } else {
            // Append new agent message
            return [...prev, { speaker: 'agent', text, mode }];
          }
        });
      }
    };

    room.on(RoomEvent.TranscriptionReceived, handleTranscription);
    return () => {
      room.off(RoomEvent.TranscriptionReceived, handleTranscription);
    };
  }, [room, mode]);

  // Sync conversation history to backend
  useEffect(() => {
    if (!room || conversationHistory.length === 0) return;

    const payload = JSON.stringify({
      type: 'TRANSCRIPT_UPDATE',
      data: conversationHistory
    });

    // Send to backend
    const encoder = new TextEncoder();
    room.localParticipant.publishData(encoder.encode(payload), { reliable: true });

  }, [conversationHistory, room]);

  // Listen for USER transcription (local participant)
  useEffect(() => {
    if (!room) return;

    const handleLocalTranscription = (
      segments: TranscriptionSegment[],
      participant?: Participant,
      publication?: any
    ) => {
      if (participant && participant.isLocal) {
        const text = segments.map((s) => s.text).join(' ');
        if (segments.some(s => s.final)) {
          setConversationHistory(prev => [
            ...prev,
            { speaker: 'user', text, mode }
          ]);
        }
      }
    };

    room.on(RoomEvent.TranscriptionReceived, handleLocalTranscription);
    return () => {
      room.off(RoomEvent.TranscriptionReceived, handleLocalTranscription);
    };
  }, [room, mode]);

  return (
    <section className="bg-transparent relative z-10 h-full w-full overflow-hidden" {...props}>
      <Background />
      <Header />

      {/* Chat Transcript */}
      <div
        className={cn(
          'fixed inset-0 grid grid-cols-1 grid-rows-1',
          !chatOpen && 'pointer-events-none'
        )}
      >
        <Fade top className="absolute inset-x-4 top-0 h-40" />
        <ScrollArea ref={scrollAreaRef} className="px-4 pt-40 pb-[150px] md:px-6 md:pb-[180px]">
          <ChatTranscript
            hidden={!chatOpen}
            messages={messages}
            className="mx-auto max-w-2xl space-y-3 transition-opacity duration-300 ease-out"
          />
        </ScrollArea>
      </div>

      {/* Custom Layout with dynamic shift */}
      <CustomLayout chatOpen={chatOpen} sidebarOpen={sidebarOpen} />

      {/* Content Sidebar */}
      <ContentSidebar key={mode} content={content} conversationHistory={conversationHistory} mode={mode} open={sidebarOpen} />

      {/* Bottom */}
      <MotionBottom
        {...BOTTOM_VIEW_MOTION_PROPS}
        className="fixed inset-x-3 bottom-0 z-50 md:inset-x-12"
      >
        <LiveTranscription sidebarOpen={sidebarOpen} />
        <div className="relative mx-auto max-w-2xl pb-3 md:pb-12 bg-card/40 backdrop-blur-xl rounded-t-3xl border-t border-primary/20 shadow-[0_-10px_40px_-15px_rgba(var(--primary),0.2)]">
          <AgentControlBar controls={controls} onChatOpenChange={setChatOpen} />
        </div>
      </MotionBottom>
    </section>
  );
};
