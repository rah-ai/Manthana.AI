import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAS } from '../utils/helpers';
import ManthanaLogo from './ManthanaLogo';

/**
 * TopicInput — Landing screen with cinematic editorial headline, topic input, persona badges.
 */
export default function TopicInput({ onStartDebate }) {
    const [topic, setTopic] = useState('');
    const [isShaking, setIsShaking] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!topic.trim()) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 600);
            inputRef.current?.focus();
            return;
        }
        onStartDebate(topic.trim());
    };

    // Stagger children animation
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
        },
    };

    return (
        <motion.div
            className="min-h-screen flex flex-col items-center justify-center px-6"
            style={{ position: 'relative', zIndex: 2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
        >
            {/* Logo + Branding */}
            <motion.div
                className="flex flex-col items-center"
                style={{ marginBottom: '24px' }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
            >
                <ManthanaLogo size={56} animated />
                <h2
                    className="font-editorial text-xl font-semibold"
                    style={{
                        color: 'var(--text-primary)',
                        marginTop: '14px',
                        letterSpacing: '0.04em',
                    }}
                >
                    Manthana<span style={{ color: 'var(--accent-gold)' }}>.AI</span>
                </h2>
            </motion.div>

            {/* Decorative line */}
            <motion.div
                className="w-px bg-gradient-to-b from-[var(--accent-gold)] to-transparent"
                style={{ height: '40px', marginBottom: '36px' }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.4 }}
                transition={{ duration: 1, delay: 0.3 }}
            />

            {/* Main Content */}
            <motion.div
                className="text-center max-w-4xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Overline */}
                <motion.p
                    className="font-body text-xs tracking-[0.35em] uppercase"
                    style={{ color: 'var(--accent-gold)', marginBottom: '40px' }}
                    variants={itemVariants}
                >
                    Multi-Agent Reasoning Arena
                </motion.p>

                {/* Headline */}
                <motion.h1
                    className="font-editorial leading-[1.05] font-bold"
                    style={{
                        color: 'var(--text-primary)',
                        fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                        marginBottom: '20px',
                        letterSpacing: '-0.02em',
                    }}
                    variants={itemVariants}
                >
                    What should the world
                </motion.h1>

                <motion.h1
                    className="font-editorial italic leading-[1.05] font-bold"
                    style={{
                        color: 'var(--accent-gold)',
                        fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                        marginBottom: '48px',
                        letterSpacing: '-0.02em',
                    }}
                    variants={itemVariants}
                >
                    debate today?
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    className="font-body text-base md:text-lg max-w-lg mx-auto leading-[1.8]"
                    style={{
                        color: 'var(--text-secondary)',
                        marginBottom: '64px',
                    }}
                    variants={itemVariants}
                >
                    Five distinct AI minds — a Contrarian, Optimist, Scientist,
                    Ethicist, and Devil&apos;s Advocate — will debate your topic
                    in real-time.
                </motion.p>

                {/* Input Section */}
                <motion.form
                    onSubmit={handleSubmit}
                    className="w-full max-w-xl mx-auto"
                    style={{ marginBottom: '56px' }}
                    variants={itemVariants}
                >
                    <div className={`relative ${isShaking ? 'shake' : ''}`} style={{ marginBottom: '32px' }}>
                        <input
                            ref={inputRef}
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            placeholder="Enter a topic, question, or dilemma..."
                            className="w-full font-body text-lg py-5 px-1 bg-transparent outline-none"
                            style={{
                                color: 'var(--text-primary)',
                                borderBottom: 'none',
                                caretColor: 'var(--accent-gold)',
                                letterSpacing: '0.01em',
                            }}
                            id="topic-input"
                            autoComplete="off"
                        />
                        {/* Animated underline */}
                        <div
                            className="absolute bottom-0 left-0 right-0 h-px"
                            style={{ backgroundColor: 'var(--border)' }}
                        />
                        <motion.div
                            className="absolute bottom-0 left-1/2 h-[2px]"
                            style={{ backgroundColor: 'var(--accent-gold)' }}
                            animate={{
                                width: isFocused ? '100%' : '0%',
                                x: isFocused ? '-50%' : '0%',
                            }}
                            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        />
                    </div>

                    <motion.button
                        type="submit"
                        className="w-full font-body text-sm font-semibold tracking-[0.15em] uppercase cursor-pointer"
                        style={{
                            backgroundColor: 'var(--accent-gold)',
                            color: 'var(--bg-primary)',
                            border: 'none',
                            borderRadius: '2px',
                            padding: '18px 32px',
                            letterSpacing: '0.15em',
                        }}
                        whileHover={{
                            scale: 1.015,
                            boxShadow: '0 8px 30px rgba(201, 168, 76, 0.25)',
                        }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.25 }}
                        id="begin-debate-btn"
                    >
                        Begin Debate
                    </motion.button>
                </motion.form>

                {/* Persona Badges */}
                <motion.div
                    className="flex flex-wrap justify-center"
                    style={{ gap: '12px', marginBottom: '64px' }}
                    variants={itemVariants}
                >
                    {PERSONAS.map((persona, i) => (
                        <motion.div
                            key={persona.name}
                            className="flex items-center font-body text-xs"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                color: 'var(--text-secondary)',
                                padding: '10px 20px',
                                gap: '10px',
                                borderRadius: '2px',
                            }}
                            whileHover={{
                                borderColor: persona.color,
                                scale: 1.03,
                                transition: { duration: 0.2 },
                            }}
                        >
                            <span style={{ fontSize: '10px' }}>{persona.emoji}</span>
                            <span style={{ letterSpacing: '0.05em' }}>{persona.name}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Divider */}
                <motion.div
                    className="w-12 h-px mx-auto"
                    style={{ backgroundColor: 'var(--border)', marginBottom: '32px' }}
                    variants={itemVariants}
                />

                {/* Suggested Topics */}
                <motion.div variants={itemVariants}>
                    <p
                        className="font-body text-[10px] uppercase tracking-[0.3em]"
                        style={{ color: 'var(--text-muted)', marginBottom: '20px' }}
                    >
                        Or try one of these
                    </p>
                    <div className="flex flex-wrap justify-center" style={{ gap: '10px' }}>
                        {[
                            'Should AI replace teachers?',
                            'Is universal basic income inevitable?',
                            'Can capitalism solve climate change?',
                        ].map((suggestion) => (
                            <motion.button
                                key={suggestion}
                                onClick={() => setTopic(suggestion)}
                                className="font-body text-xs cursor-pointer"
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-muted)',
                                    padding: '10px 20px',
                                    borderRadius: '2px',
                                    letterSpacing: '0.02em',
                                }}
                                whileHover={{
                                    borderColor: 'var(--accent-gold)',
                                    color: 'var(--accent-gold)',
                                    scale: 1.03,
                                }}
                                transition={{ duration: 0.2 }}
                            >
                                {suggestion}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* Bottom decorative line */}
            <motion.div
                className="w-px bg-gradient-to-b from-[var(--accent-gold)] via-transparent to-transparent"
                style={{ height: '60px', marginTop: '48px' }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.3 }}
                transition={{ duration: 1, delay: 1.5 }}
            />
        </motion.div>
    );
}
