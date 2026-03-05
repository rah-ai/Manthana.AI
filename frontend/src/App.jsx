import React, { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { useDebate } from './hooks/useDebate';
import { PERSONAS } from './utils/helpers';
import ThemeToggle from './components/ThemeToggle';
import FloatingLogos from './components/FloatingLogos';
import ManthanaLogo from './components/ManthanaLogo';
import TopicInput from './components/TopicInput';
import LoadingOrchestrator from './components/LoadingOrchestrator';
import AgentCard from './components/AgentCard';
import DebateThread from './components/DebateThread';
import ConsensusMeter from './components/ConsensusMeter';
import './styles/globals.css';

// Lazy load VerdictPanel for performance
const VerdictPanel = lazy(() => import('./components/VerdictPanel'));
/**
 * DebateArena — Premium debate view with agent cards + transcript.
 */
function DebateArena({
  topic,
  currentRound,
  arguments: debateArgs,
  currentChunks,
  activePersona,
  scores,
  onReset,
}) {
  return (
    <motion.div
      className="min-h-screen flex flex-col"
      style={{ position: 'relative', zIndex: 2 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Top Bar */}
      <motion.div
        className="flex items-center justify-between"
        style={{
          padding: '16px 28px',
          borderBottom: '1px solid var(--border)',
          backgroundColor: 'var(--bg-surface)',
          backdropFilter: 'blur(12px)',
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center" style={{ gap: '14px' }}>
          {/* Back Button */}
          <motion.button
            onClick={onReset}
            className="flex items-center justify-center cursor-pointer"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              backgroundColor: 'transparent',
              color: 'var(--text-muted)',
              fontSize: '16px',
            }}
            whileHover={{
              borderColor: 'var(--accent-gold)',
              color: 'var(--accent-gold)',
            }}
            whileTap={{ scale: 0.95 }}
            title="Back to home"
          >
            ←
          </motion.button>

          <ManthanaLogo size={28} />
          <div>
            <h1
              className="font-editorial text-sm font-semibold"
              style={{ color: 'var(--text-primary)', letterSpacing: '0.02em' }}
            >
              Manthana<span style={{ color: 'var(--accent-gold)' }}>.AI</span>
            </h1>
            <p
              className="font-body text-[10px]"
              style={{ color: 'var(--text-muted)', marginTop: '1px' }}
            >
              {topic}
            </p>
          </div>
        </div>

        {/* Round Indicator */}
        <motion.div
          className="flex items-center font-body text-xs font-semibold"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--accent-gold)',
            color: 'var(--accent-gold)',
            padding: '8px 18px',
            borderRadius: '4px',
            letterSpacing: '0.08em',
          }}
          key={currentRound}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, type: 'spring' }}
        >
          Round {currentRound} of 2
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <div
        className="flex-1 flex flex-col lg:flex-row"
        style={{ padding: '24px 28px', gap: '24px' }}
      >
        {/* Left: Agent Cards */}
        <div className="flex-1">
          {/* Consensus Meter */}
          <div style={{ marginBottom: '20px' }}>
            <ConsensusMeter scores={scores} />
          </div>

          {/* Agent Cards Grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
            style={{ gap: '16px' }}
          >
            {PERSONAS.map((persona, i) => {
              const personaArgs = debateArgs.filter(
                (a) => a.persona === persona.name
              );
              const latestArg = personaArgs[personaArgs.length - 1];
              const isSpeaking = activePersona === persona.name;

              return (
                <AgentCard
                  key={persona.name}
                  name={persona.name}
                  emoji={persona.emoji}
                  color={persona.color}
                  role={persona.role}
                  argument={latestArg?.argument}
                  streamingText={
                    isSpeaking ? currentChunks[persona.name] : null
                  }
                  score={latestArg?.score}
                  isSpeaking={isSpeaking}
                  isActive={!!latestArg}
                  round={latestArg?.round || currentRound}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Debate Thread */}
        <div className="w-full lg:w-96 xl:w-[440px] flex-shrink-0">
          <DebateThread
            arguments={debateArgs}
            currentChunks={currentChunks}
            activePersona={activePersona}
          />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * SynthesisLoading — Shown during synthesis phase.
 */
function SynthesisLoading() {
  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="text-center">
        <motion.div
          style={{ marginBottom: '24px' }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ManthanaLogo size={48} />
        </motion.div>
        <motion.h2
          className="font-editorial text-2xl md:text-3xl italic"
          style={{ color: 'var(--text-primary)', marginBottom: '12px' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Synthesizing the debate...
        </motion.h2>
        <p
          className="font-body text-sm"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.04em' }}
        >
          The meta-synthesizer is analyzing all arguments
        </p>
        <div
          className="flex justify-center"
          style={{ gap: '8px', marginTop: '32px' }}
        >
          {PERSONAS.map((p, i) => (
            <motion.div
              key={i}
              className="rounded-full"
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: p.color,
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.12,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * ReconnectBanner — Shown when WebSocket disconnects.
 */
function ReconnectBanner({ onReconnect }) {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-3 py-3 px-6"
      style={{
        backgroundColor: '#C0392B',
        color: '#fff',
      }}
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <span className="font-body text-sm">Connection lost.</span>
      <button
        onClick={onReconnect}
        className="font-body text-sm font-600 underline cursor-pointer bg-transparent border-none"
        style={{ color: '#fff' }}
      >
        Reconnect
      </button>
    </motion.div>
  );
}

/**
 * FloatingWatermark — Subtle floating logo watermark in the bottom-left corner.
 */
function FloatingWatermark() {
  return (
    <motion.div
      className="fixed bottom-4 left-4 z-30 flex items-center pointer-events-none select-none"
      style={{ gap: '8px' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.15 }}
      transition={{ delay: 2, duration: 1 }}
    >
      <ManthanaLogo size={18} animated />
      <span
        className="font-editorial text-[10px]"
        style={{ color: 'var(--text-muted)', letterSpacing: '0.08em' }}
      >
        Manthana.AI
      </span>
    </motion.div>
  );
}

/**
 * App — Main application orchestrating all screens.
 */
function AppContent() {
  const debate = useDebate();
  const {
    phase,
    topic,
    currentRound,
    activePersona,
    arguments: debateArgs,
    currentChunks,
    scores,
    verdict,
    error,
    isConnected,
    startDebate,
    resetDebate,
    connect,
  } = debate;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <ThemeToggle />
      <FloatingLogos />
      <FloatingWatermark />

      {/* Reconnect Banner — only show during active debate */}
      {!isConnected && phase !== 'idle' && phase !== 'loading' && (
        <ReconnectBanner onReconnect={connect} />
      )}

      {/* Error Display — only show during active debate */}
      {error && phase !== 'idle' && (
        <motion.div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-sm font-body text-sm"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid #C0392B',
            color: '#C0392B',
          }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {error}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {/* Landing Screen */}
        {phase === 'idle' && (
          <motion.div key="idle" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <TopicInput onStartDebate={startDebate} />
          </motion.div>
        )}

        {/* Loading Screen */}
        {phase === 'loading' && (
          <motion.div key="loading" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <LoadingOrchestrator />
          </motion.div>
        )}

        {/* Debate Screen */}
        {(phase === 'debating' || phase === 'synthesis') && (
          <motion.div key="debate" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <DebateArena
              topic={topic}
              currentRound={currentRound}
              arguments={debateArgs}
              currentChunks={currentChunks}
              activePersona={activePersona}
              scores={scores}
              onReset={resetDebate}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Synthesis Overlay */}
      {phase === 'synthesis' && <SynthesisLoading />}

      {/* Verdict Panel (lazy loaded) */}
      {phase === 'verdict' && verdict && (
        <Suspense fallback={null}>
          <VerdictPanel verdict={verdict} onReset={resetDebate} />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
