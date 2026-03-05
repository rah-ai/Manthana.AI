import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPersonaColor, getPersonaEmoji } from '../utils/helpers';

/**
 * DebateThread — Scrollable chronological transcript with premium styling.
 */
export default function DebateThread({ arguments: debateArgs, currentChunks, activePersona }) {
    const scrollRef = useRef(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [debateArgs, currentChunks]);

    return (
        <div
            className="flex flex-col h-full overflow-hidden"
            style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
            }}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between flex-shrink-0"
                style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid var(--border)',
                }}
            >
                <div>
                    <h3
                        className="font-editorial text-base font-semibold"
                        style={{ color: 'var(--text-primary)', letterSpacing: '0.01em' }}
                    >
                        Debate Transcript
                    </h3>
                    <p
                        className="font-body text-[11px]"
                        style={{ color: 'var(--text-muted)', marginTop: '4px' }}
                    >
                        {debateArgs.length} argument{debateArgs.length !== 1 ? 's' : ''} recorded
                    </p>
                </div>

                {/* Live indicator */}
                {activePersona && (
                    <motion.div
                        className="flex items-center"
                        style={{ gap: '6px' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <motion.div
                            className="rounded-full"
                            style={{
                                width: '6px',
                                height: '6px',
                                backgroundColor: 'var(--accent-gold)',
                            }}
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                        />
                        <span
                            className="font-body text-[10px] uppercase"
                            style={{
                                color: 'var(--accent-gold)',
                                letterSpacing: '0.1em',
                            }}
                        >
                            Live
                        </span>
                    </motion.div>
                )}
            </div>

            {/* Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto"
                style={{
                    padding: '16px 24px',
                    maxHeight: 'calc(100vh - 280px)',
                }}
            >
                <AnimatePresence>
                    {debateArgs.map((arg, index) => (
                        <motion.div
                            key={`${arg.persona}-${arg.round}-${index}`}
                            style={{
                                paddingLeft: '16px',
                                paddingTop: '16px',
                                paddingBottom: '16px',
                                borderLeft: `2px solid ${getPersonaColor(arg.persona)}`,
                                marginBottom: '12px',
                            }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.4,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                        >
                            {/* Message Header */}
                            <div
                                className="flex items-center"
                                style={{ gap: '8px', marginBottom: '10px' }}
                            >
                                <span style={{ fontSize: '14px' }}>{getPersonaEmoji(arg.persona)}</span>
                                <span
                                    className="font-body text-xs font-semibold"
                                    style={{ color: getPersonaColor(arg.persona) }}
                                >
                                    {arg.persona}
                                </span>
                                <span
                                    className="font-body text-[10px]"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    · Round {arg.round}
                                </span>
                                {arg.score !== undefined && (
                                    <span
                                        className="font-mono text-[10px] ml-auto"
                                        style={{
                                            color: getPersonaColor(arg.persona),
                                            opacity: 0.7,
                                        }}
                                    >
                                        {arg.score}/100
                                    </span>
                                )}
                            </div>

                            {/* Message Body */}
                            <p
                                className="font-body text-[13px] leading-[1.75]"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {arg.argument}
                            </p>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Currently streaming message */}
                {activePersona && currentChunks[activePersona] && (
                    <motion.div
                        style={{
                            paddingLeft: '16px',
                            paddingTop: '16px',
                            paddingBottom: '16px',
                            borderLeft: `2px solid ${getPersonaColor(activePersona)}`,
                            marginBottom: '12px',
                            backgroundColor: getPersonaColor(activePersona) + '06',
                            borderRadius: '0 4px 4px 0',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div
                            className="flex items-center"
                            style={{ gap: '8px', marginBottom: '10px' }}
                        >
                            <span style={{ fontSize: '14px' }}>{getPersonaEmoji(activePersona)}</span>
                            <span
                                className="font-body text-xs font-semibold"
                                style={{ color: getPersonaColor(activePersona) }}
                            >
                                {activePersona}
                            </span>
                            <motion.span
                                className="font-body text-[10px]"
                                style={{ color: 'var(--accent-gold)' }}
                                animate={{ opacity: [1, 0.4, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                · Speaking...
                            </motion.span>
                        </div>
                        <p
                            className="font-body text-[13px] leading-[1.75] typewriter-cursor"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {currentChunks[activePersona]}
                        </p>
                    </motion.div>
                )}

                {/* Empty state */}
                {debateArgs.length === 0 && !activePersona && (
                    <motion.div
                        className="flex flex-col items-center justify-center"
                        style={{ height: '160px' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <img
                            src="/logo.png"
                            alt=""
                            style={{
                                width: '32px',
                                height: '32px',
                                opacity: 0.15,
                                marginBottom: '12px',
                            }}
                        />
                        <p
                            className="font-body text-sm italic"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            Debate transcript will appear here...
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
