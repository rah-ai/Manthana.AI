import React, { memo } from 'react';
import { motion } from 'framer-motion';

/**
 * AgentCard — Premium agent card with speaking glow, smooth entrance, subtle hover.
 */
const AgentCard = memo(function AgentCard({
    name,
    emoji,
    color,
    role,
    argument,
    streamingText,
    score,
    isSpeaking,
    isActive,
    round,
}) {
    const displayText = streamingText || argument || '';

    // Truncate long arguments for card view
    const truncatedText = displayText.length > 280
        ? displayText.slice(0, 280) + '...'
        : displayText;

    return (
        <motion.div
            className="relative flex flex-col overflow-hidden"
            style={{
                backgroundColor: 'var(--bg-card)',
                border: `1px solid ${isSpeaking ? color + '50' : 'var(--border)'}`,
                borderRadius: '6px',
                minHeight: '200px',
                padding: '24px',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{
                opacity: 1,
                y: 0,
                scale: isSpeaking ? 1.02 : 1,
                boxShadow: isSpeaking
                    ? `0 0 40px ${color}20, 0 8px 32px var(--shadow)`
                    : '0 2px 12px var(--shadow)',
            }}
            whileHover={{
                y: -2,
                boxShadow: `0 8px 24px var(--shadow)`,
                transition: { duration: 0.2 },
            }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            layout
        >
            {/* Accent stripe at top */}
            <motion.div
                className="absolute top-0 left-0 right-0"
                style={{
                    height: '3px',
                    background: `linear-gradient(90deg, ${color}, ${color}60)`,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            />

            {/* Header */}
            <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
                <div className="flex items-center" style={{ gap: '12px' }}>
                    {/* Emoji with subtle background */}
                    <motion.div
                        className="flex items-center justify-center"
                        style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '6px',
                            backgroundColor: color + '12',
                            fontSize: '18px',
                        }}
                        animate={isSpeaking ? {
                            boxShadow: [`0 0 0px ${color}00`, `0 0 12px ${color}30`, `0 0 0px ${color}00`],
                        } : {}}
                        transition={isSpeaking ? { duration: 2, repeat: Infinity } : {}}
                    >
                        {emoji}
                    </motion.div>
                    <div>
                        <h3
                            className="font-editorial text-sm font-semibold"
                            style={{ color: 'var(--text-primary)', letterSpacing: '0.01em' }}
                        >
                            {name}
                        </h3>
                        <p
                            className="font-body text-[11px]"
                            style={{ color: 'var(--text-muted)', marginTop: '2px' }}
                        >
                            {role}
                        </p>
                    </div>
                </div>

                {/* Score badge */}
                {score !== undefined && score !== null && (
                    <motion.div
                        className="flex items-center font-mono text-xs font-medium"
                        style={{
                            backgroundColor: color + '12',
                            color: color,
                            border: `1px solid ${color}25`,
                            padding: '5px 12px',
                            borderRadius: '4px',
                            letterSpacing: '0.05em',
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, type: 'spring' }}
                    >
                        {score}<span style={{ opacity: 0.5, marginLeft: '2px' }}>/100</span>
                    </motion.div>
                )}
            </div>

            {/* Argument text */}
            <div className="flex-1" style={{ marginBottom: '12px' }}>
                {displayText ? (
                    <p
                        className={`font-body text-[13px] leading-[1.7] ${isSpeaking ? 'typewriter-cursor' : ''}`}
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        {truncatedText}
                    </p>
                ) : (
                    <div className="flex items-center" style={{ gap: '8px', marginTop: '12px' }}>
                        <motion.div
                            className="rounded-full"
                            style={{
                                width: '6px',
                                height: '6px',
                                backgroundColor: color,
                            }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span
                            className="font-body text-xs italic"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            Awaiting turn...
                        </span>
                    </div>
                )}
            </div>

            {/* Footer — Round indicator */}
            <div
                className="flex items-center justify-between"
                style={{
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border)',
                }}
            >
                <span
                    className="font-body text-[10px] uppercase"
                    style={{
                        color: 'var(--text-muted)',
                        letterSpacing: '0.12em',
                    }}
                >
                    Round {round || 1}
                </span>

                {/* Speaking pulse */}
                {isSpeaking && (
                    <motion.div
                        className="flex items-center"
                        style={{ gap: '4px' }}
                    >
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="rounded-full"
                                style={{
                                    width: '3px',
                                    height: '3px',
                                    backgroundColor: color,
                                }}
                                animate={{ opacity: [0.2, 1, 0.2] }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: i * 0.15,
                                }}
                            />
                        ))}
                        <span
                            className="font-body text-[10px]"
                            style={{ color, marginLeft: '4px' }}
                        >
                            Speaking
                        </span>
                    </motion.div>
                )}
            </div>

            {/* Bottom progress bar while speaking */}
            {isSpeaking && (
                <motion.div
                    className="absolute bottom-0 left-0"
                    style={{
                        height: '2px',
                        background: `linear-gradient(90deg, ${color}, ${color}40)`,
                    }}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 10, ease: 'linear' }}
                />
            )}
        </motion.div>
    );
});

export default AgentCard;
