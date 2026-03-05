import React from 'react';
import { motion } from 'framer-motion';
import { varianceToConsensus, calculateVariance, PERSONAS } from '../utils/helpers';

/**
 * ConsensusMeter — Premium horizontal consensus bar with persona score pills.
 */
export default function ConsensusMeter({ scores }) {
    const scoreValues = Object.values(scores || {}).filter(s => typeof s === 'number');
    const variance = calculateVariance(scoreValues);
    const consensus = varianceToConsensus(variance);

    return (
        <motion.div
            className="w-full"
            style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '20px 24px',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Labels */}
            <div
                className="flex justify-between items-center"
                style={{ marginBottom: '14px' }}
            >
                <span
                    className="font-body text-[10px] uppercase"
                    style={{
                        color: '#C0392B',
                        letterSpacing: '0.12em',
                    }}
                >
                    Divided
                </span>
                <span
                    className="font-editorial text-sm font-semibold"
                    style={{ color: 'var(--accent-gold)' }}
                >
                    Consensus
                </span>
                <span
                    className="font-body text-[10px] uppercase"
                    style={{
                        color: '#27AE60',
                        letterSpacing: '0.12em',
                    }}
                >
                    Unified
                </span>
            </div>

            {/* Bar track */}
            <div
                className="relative w-full overflow-hidden"
                style={{
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: 'var(--border)',
                }}
            >
                {/* Gradient fill */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(90deg, #C0392B, #F39C12, #27AE60)',
                        opacity: 0.25,
                        borderRadius: '3px',
                    }}
                />

                {/* Position indicator */}
                <motion.div
                    className="absolute top-1/2"
                    style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-gold)',
                        boxShadow: '0 0 8px var(--accent-gold), 0 0 16px rgba(201,168,76,0.2)',
                        transform: 'translateY(-50%)',
                        border: '2px solid var(--bg-card)',
                    }}
                    animate={{
                        left: `calc(${consensus * 100}% - 7px)`,
                    }}
                    transition={{
                        type: 'spring',
                        damping: 20,
                        stiffness: 100,
                    }}
                />
            </div>

            {/* Score pills */}
            {scoreValues.length > 0 && (
                <div
                    className="flex flex-wrap justify-center"
                    style={{ gap: '8px', marginTop: '16px' }}
                >
                    {Object.entries(scores || {}).map(([name, score]) => {
                        const persona = PERSONAS.find(p => p.name === name);
                        const pColor = persona?.color || 'var(--text-muted)';
                        return (
                            <motion.div
                                key={name}
                                className="flex items-center font-mono text-[11px]"
                                style={{
                                    padding: '4px 10px',
                                    borderRadius: '3px',
                                    backgroundColor: pColor + '10',
                                    color: pColor,
                                    border: `1px solid ${pColor}20`,
                                    gap: '5px',
                                }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span style={{ fontSize: '10px' }}>{persona?.emoji}</span>
                                <span>{score}</span>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </motion.div>
    );
}
