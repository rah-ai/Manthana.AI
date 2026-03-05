import React from 'react';
import { motion } from 'framer-motion';
import { scoreToOffset, PERSONAS } from '../utils/helpers';
import ManthanaLogo from './ManthanaLogo';

/**
 * ScoreRing — Animated SVG circular score indicator.
 */
function ScoreRing({ score, color, name, emoji, size = 90 }) {
    const circumference = 2 * Math.PI * 36;
    const offset = scoreToOffset(score, circumference);

    return (
        <motion.div
            className="flex flex-col items-center"
            style={{ gap: '8px' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} viewBox="0 0 88 88">
                    <circle
                        cx="44"
                        cy="44"
                        r="36"
                        fill="none"
                        stroke="var(--border)"
                        strokeWidth="4"
                    />
                    <motion.circle
                        cx="44"
                        cy="44"
                        r="36"
                        fill="none"
                        stroke={color}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
                        transform="rotate(-90 44 44)"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span style={{ fontSize: '16px' }}>{emoji}</span>
                    <motion.span
                        className="font-mono text-xs font-semibold"
                        style={{ color, marginTop: '2px' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        {score}
                    </motion.span>
                </div>
            </div>
            <span
                className="font-body text-[10px]"
                style={{ color: 'var(--text-muted)', letterSpacing: '0.04em' }}
            >
                {name}
            </span>
        </motion.div>
    );
}

/**
 * VerdictPanel — Premium synthesis verdict with editorial design.
 */
export default function VerdictPanel({ verdict, onReset }) {
    if (!verdict) return null;

    const winnerPersona = PERSONAS.find(p => p.name === verdict.winning_persona);

    return (
        <motion.div
            className="fixed inset-0 z-40 flex items-end justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {/* Backdrop */}
            <motion.div
                className="absolute inset-0"
                style={{ backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onReset}
            />

            {/* Panel */}
            <motion.div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto"
                style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderBottom: 'none',
                    borderRadius: '12px 12px 0 0',
                }}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 28, stiffness: 130 }}
            >
                <div style={{ padding: '48px 40px' }}>
                    {/* Header */}
                    <div className="text-center" style={{ marginBottom: '40px' }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            style={{ marginBottom: '16px' }}
                        >
                            <ManthanaLogo size={36} />
                        </motion.div>
                        <motion.p
                            className="font-body text-[11px] uppercase"
                            style={{
                                color: 'var(--accent-gold)',
                                letterSpacing: '0.25em',
                                marginBottom: '12px',
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            Final Synthesis
                        </motion.p>
                        <motion.h2
                            className="font-editorial text-3xl md:text-4xl font-bold"
                            style={{ color: 'var(--text-primary)' }}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            The Verdict
                        </motion.h2>
                    </div>

                    {/* Confidence Score */}
                    <motion.div
                        className="text-center"
                        style={{ marginBottom: '40px' }}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <span
                            className="font-editorial font-bold"
                            style={{
                                color: 'var(--accent-gold)',
                                fontSize: 'clamp(64px, 10vw, 96px)',
                                lineHeight: 1,
                            }}
                        >
                            {verdict.confidence_score}
                        </span>
                        <p
                            className="font-body text-[10px] uppercase"
                            style={{
                                color: 'var(--text-muted)',
                                letterSpacing: '0.15em',
                                marginTop: '8px',
                            }}
                        >
                            Confidence Score
                        </p>
                    </motion.div>

                    {/* Winning Persona */}
                    {winnerPersona && (
                        <motion.div
                            className="text-center"
                            style={{
                                marginBottom: '36px',
                                padding: '28px',
                                borderRadius: '8px',
                                backgroundColor: 'var(--bg-card)',
                                border: `1px solid ${winnerPersona.color}30`,
                            }}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <span style={{ fontSize: '24px' }}>👑</span>
                            <h3
                                className="font-editorial text-xl font-semibold gold-shimmer"
                                style={{ marginTop: '8px' }}
                            >
                                {winnerPersona.emoji} {verdict.winning_persona}
                            </h3>
                            <p
                                className="font-body text-[13px] leading-[1.7]"
                                style={{
                                    color: 'var(--text-secondary)',
                                    marginTop: '10px',
                                    maxWidth: '500px',
                                    marginLeft: 'auto',
                                    marginRight: 'auto',
                                }}
                            >
                                {verdict.winning_reason}
                            </p>
                        </motion.div>
                    )}

                    {/* Insights Grid */}
                    <div
                        className="grid grid-cols-1 md:grid-cols-2"
                        style={{ gap: '16px', marginBottom: '36px' }}
                    >
                        <motion.div
                            style={{
                                padding: '24px',
                                borderRadius: '8px',
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                            }}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 }}
                        >
                            <h4
                                className="font-editorial text-sm font-semibold"
                                style={{
                                    color: 'var(--accent-gold)',
                                    marginBottom: '12px',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                Strongest Insight
                            </h4>
                            <p
                                className="font-body text-[13px] leading-[1.7]"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {verdict.strongest_insight}
                            </p>
                        </motion.div>

                        <motion.div
                            style={{
                                padding: '24px',
                                borderRadius: '8px',
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                            }}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            <h4
                                className="font-editorial text-sm font-semibold"
                                style={{
                                    color: 'var(--accent-gold)',
                                    marginBottom: '12px',
                                    letterSpacing: '0.02em',
                                }}
                            >
                                Most Overlooked Point
                            </h4>
                            <p
                                className="font-body text-[13px] leading-[1.7]"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {verdict.most_overlooked_point}
                            </p>
                        </motion.div>
                    </div>

                    {/* Final Verdict */}
                    <motion.div
                        className="text-center"
                        style={{
                            marginBottom: '36px',
                            padding: '28px',
                            borderRadius: '8px',
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--accent-gold)',
                        }}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                    >
                        <h4
                            className="font-editorial text-sm font-semibold"
                            style={{
                                color: 'var(--accent-gold)',
                                marginBottom: '14px',
                                letterSpacing: '0.02em',
                            }}
                        >
                            Final Verdict
                        </h4>
                        <p
                            className="font-body text-[14px] leading-[1.8]"
                            style={{
                                color: 'var(--text-primary)',
                                maxWidth: '600px',
                                marginLeft: 'auto',
                                marginRight: 'auto',
                            }}
                        >
                            {verdict.final_verdict}
                        </p>
                    </motion.div>

                    {/* Score Rings */}
                    <motion.div
                        style={{ marginBottom: '36px' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                    >
                        <h4
                            className="font-editorial text-base font-semibold text-center"
                            style={{
                                color: 'var(--text-primary)',
                                marginBottom: '24px',
                                letterSpacing: '0.02em',
                            }}
                        >
                            Argument Scores
                        </h4>
                        <div
                            className="flex flex-wrap justify-center"
                            style={{ gap: '24px' }}
                        >
                            {PERSONAS.map((persona) => (
                                <ScoreRing
                                    key={persona.name}
                                    name={persona.name}
                                    emoji={persona.emoji}
                                    color={persona.color}
                                    score={verdict.argument_scores?.[persona.name] || 0}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Reset Button */}
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        <motion.button
                            onClick={onReset}
                            className="font-body text-sm font-semibold uppercase cursor-pointer"
                            style={{
                                backgroundColor: 'var(--accent-gold)',
                                color: 'var(--bg-primary)',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '14px 48px',
                                letterSpacing: '0.12em',
                            }}
                            whileHover={{ scale: 1.03, boxShadow: '0 4px 20px rgba(201,168,76,0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            id="debate-again-btn"
                        >
                            Debate Again
                        </motion.button>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
}
