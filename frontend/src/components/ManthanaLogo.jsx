import React from 'react';
import { motion } from 'framer-motion';

/**
 * ManthanaLogo — SVG logo component, theme-aware, infinitely scalable.
 * A stylized pentagon with an inner geometric "flame/churning" motif,
 * representing "Manthana" (churning of ideas).
 */
export default function ManthanaLogo({
    size = 40,
    color,
    animated = false,
    className = '',
    style = {},
}) {
    const fillColor = color || 'var(--accent-gold)';
    const secondaryColor = color
        ? color + '80'
        : 'var(--accent-gold-hover)';

    const Wrapper = animated ? motion.svg : 'svg';
    const animationProps = animated
        ? {
            animate: { rotate: [0, 2, -2, 0] },
            transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }
        : {};

    return (
        <Wrapper
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={style}
            {...animationProps}
        >
            {/* Outer pentagon */}
            <path
                d="M32 4L58 22L48 52H16L6 22L32 4Z"
                stroke={fillColor}
                strokeWidth="1.5"
                fill="none"
                opacity="0.6"
            />

            {/* Inner diamond shape — the "churning core" */}
            <path
                d="M32 14L44 28L32 50L20 28L32 14Z"
                stroke={fillColor}
                strokeWidth="1.2"
                fill={fillColor}
                fillOpacity="0.08"
            />

            {/* Central flame / energy lines */}
            <path
                d="M32 20L36 30L32 42L28 30L32 20Z"
                fill={fillColor}
                fillOpacity="0.3"
            />

            {/* Top apex accent */}
            <circle cx="32" cy="12" r="1.5" fill={fillColor} />

            {/* Left and right nodes */}
            <circle cx="20" cy="28" r="1" fill={fillColor} opacity="0.5" />
            <circle cx="44" cy="28" r="1" fill={fillColor} opacity="0.5" />

            {/* Bottom node */}
            <circle cx="32" cy="50" r="1" fill={fillColor} opacity="0.5" />

            {/* Cross lines — representing debate/exchange */}
            <line
                x1="24"
                y1="24"
                x2="40"
                y2="36"
                stroke={fillColor}
                strokeWidth="0.6"
                opacity="0.3"
            />
            <line
                x1="40"
                y1="24"
                x2="24"
                y2="36"
                stroke={fillColor}
                strokeWidth="0.6"
                opacity="0.3"
            />
        </Wrapper>
    );
}

/**
 * ManthanaLogoMark — Logo + wordmark combo for headers.
 */
export function ManthanaLogoMark({ size = 32, showText = true }) {
    return (
        <div className="flex items-center" style={{ gap: '10px' }}>
            <ManthanaLogo size={size} />
            {showText && (
                <span
                    className="font-editorial font-semibold"
                    style={{
                        color: 'var(--text-primary)',
                        fontSize: `${Math.max(14, size * 0.45)}px`,
                        letterSpacing: '0.04em',
                    }}
                >
                    Manthana<span style={{ color: 'var(--accent-gold)' }}>.AI</span>
                </span>
            )}
        </div>
    );
}
