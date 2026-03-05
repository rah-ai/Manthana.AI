import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import ManthanaLogo from './ManthanaLogo';

/**
 * FloatingLogos — Decorative floating SVG logo particles with orbital lines.
 * Creates depth like CogniFloe's space aesthetic using the brand logo.
 */
export default function FloatingLogos({ count = 6 }) {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: 5 + Math.random() * 90,
            y: 5 + Math.random() * 90,
            size: 14 + Math.random() * 22,
            opacity: 0.03 + Math.random() * 0.05,
            duration: 18 + Math.random() * 22,
            delay: Math.random() * 6,
            driftX: -25 + Math.random() * 50,
            driftY: -25 + Math.random() * 50,
            rotation: Math.random() * 360,
            rotationDrift: -15 + Math.random() * 30,
        }));
    }, [count]);

    // Fixed seed for dots so they don't remount
    const dots = useMemo(() => {
        return Array.from({ length: 12 }, (_, i) => ({
            id: i,
            x: 8 + (i * 7.3) % 84,
            y: 6 + (i * 13.7) % 88,
            duration: 3 + (i % 4),
            delay: i * 0.4,
        }));
    }, []);

    return (
        <div
            className="fixed inset-0 pointer-events-none overflow-hidden"
            style={{ zIndex: 1 }}
            aria-hidden="true"
        >
            {/* Floating logo particles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        opacity: p.opacity,
                    }}
                    animate={{
                        x: [0, p.driftX, -p.driftX * 0.5, 0],
                        y: [0, p.driftY * 0.5, p.driftY, 0],
                        rotate: [p.rotation, p.rotation + p.rotationDrift, p.rotation],
                        scale: [1, 1.08, 0.96, 1],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: p.delay,
                    }}
                >
                    <ManthanaLogo size={p.size} />
                </motion.div>
            ))}

            {/* Subtle orbital lines */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.035 }}>
                <motion.ellipse
                    cx="72%"
                    cy="28%"
                    rx="220"
                    ry="100"
                    fill="none"
                    stroke="var(--accent-gold)"
                    strokeWidth="0.5"
                    strokeDasharray="4 10"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '72% 28%' }}
                />
                <motion.ellipse
                    cx="22%"
                    cy="70%"
                    rx="160"
                    ry="80"
                    fill="none"
                    stroke="var(--accent-gold)"
                    strokeWidth="0.5"
                    strokeDasharray="3 12"
                    initial={{ rotate: 20 }}
                    animate={{ rotate: 380 }}
                    transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '22% 70%' }}
                />
            </svg>

            {/* Tiny twinkling dots */}
            {dots.map((d) => (
                <motion.div
                    key={`dot-${d.id}`}
                    className="absolute rounded-full"
                    style={{
                        left: `${d.x}%`,
                        top: `${d.y}%`,
                        width: '2px',
                        height: '2px',
                        backgroundColor: 'var(--accent-gold)',
                    }}
                    animate={{ opacity: [0.04, 0.14, 0.04], scale: [1, 1.4, 1] }}
                    transition={{
                        duration: d.duration,
                        repeat: Infinity,
                        delay: d.delay,
                    }}
                />
            ))}
        </div>
    );
}
