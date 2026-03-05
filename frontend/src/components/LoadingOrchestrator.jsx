import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAS } from '../utils/helpers';
import ManthanaLogo from './ManthanaLogo';

/**
 * LoadingOrchestrator — Premium "Assembling the council..." screen
 * with staggered entrance animations matching the editorial aesthetic.
 */
export default function LoadingOrchestrator() {
    return (
        <motion.div
            className="min-h-screen flex flex-col items-center justify-center px-6"
            style={{ position: 'relative', zIndex: 2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
        >
            {/* Logo */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                style={{ marginBottom: '32px' }}
            >
                <ManthanaLogo size={48} animated />
            </motion.div>

            {/* Title */}
            <motion.div
                className="text-center"
                style={{ marginBottom: '48px' }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h2
                    className="font-editorial text-3xl md:text-4xl italic"
                    style={{ color: 'var(--text-primary)', marginBottom: '12px' }}
                >
                    Assembling the council...
                </h2>
                <p
                    className="font-body text-sm"
                    style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}
                >
                    Five minds are preparing to debate
                </p>
            </motion.div>

            {/* Agent Cards Grid */}
            <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 w-full"
                style={{ gap: '16px', maxWidth: '1100px' }}
            >
                {PERSONAS.map((persona, index) => (
                    <motion.div
                        key={persona.name}
                        className="flex flex-col items-center text-center"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            borderRadius: '6px',
                            padding: '28px 20px',
                        }}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                            duration: 0.5,
                            delay: 0.4 + index * 0.12,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                    >
                        {/* Emoji with background */}
                        <motion.div
                            className="flex items-center justify-center"
                            style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '8px',
                                backgroundColor: persona.color + '12',
                                fontSize: '22px',
                                marginBottom: '14px',
                            }}
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                delay: index * 0.2,
                            }}
                        >
                            {persona.emoji}
                        </motion.div>

                        {/* Name */}
                        <h3
                            className="font-editorial text-sm font-semibold"
                            style={{
                                color: 'var(--text-primary)',
                                marginBottom: '4px',
                                letterSpacing: '0.02em',
                            }}
                        >
                            {persona.name}
                        </h3>

                        {/* Role */}
                        <p
                            className="font-body text-[11px]"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {persona.role}
                        </p>

                        {/* Gradient bar */}
                        <motion.div
                            className="w-full"
                            style={{
                                height: '2px',
                                borderRadius: '1px',
                                marginTop: '16px',
                                background: `linear-gradient(90deg, ${persona.color}, ${persona.color}40)`,
                            }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.8, delay: 0.7 + index * 0.12 }}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Pulsing dots */}
            <motion.div
                className="flex"
                style={{ gap: '8px', marginTop: '40px' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="rounded-full"
                        style={{
                            width: '6px',
                            height: '6px',
                            backgroundColor: 'var(--accent-gold)',
                        }}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: i * 0.2,
                        }}
                    />
                ))}
            </motion.div>
        </motion.div>
    );
}
