/**
 * Manthana.AI — Utility Helpers
 */

/**
 * Debounce a function call.
 */
export function debounce(fn, delay = 100) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Calculate variance of an array of numbers (used for ConsensusMeter).
 * Lower variance = more consensus.
 */
export function calculateVariance(scores) {
    if (!scores || scores.length === 0) return 0;
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const squaredDiffs = scores.map(s => Math.pow(s - mean, 2));
    return squaredDiffs.reduce((a, b) => a + b, 0) / scores.length;
}

/**
 * Map variance to a consensus position (0 = divided, 1 = unified).
 */
export function varianceToConsensus(variance) {
    // Max expected variance is ~2500 (scores 0-100)
    const normalized = 1 - Math.min(variance / 800, 1);
    return Math.max(0, Math.min(1, normalized));
}

/**
 * Calculate the stroke-dashoffset for an SVG score ring.
 * Circumference of a circle with r=45 is ~283.
 */
export function scoreToOffset(score, circumference = 283) {
    return circumference - (score / 100) * circumference;
}

/**
 * Persona data for the frontend (matches backend personas).
 */
export const PERSONAS = [
    { name: 'Contrarian', emoji: '🔴', color: '#C0392B', role: 'Sharp contrarian thinker' },
    { name: 'Optimist', emoji: '🟢', color: '#27AE60', role: 'Possibility-focused strategist' },
    { name: 'Scientist', emoji: '🔵', color: '#2980B9', role: 'Evidence-driven analyst' },
    { name: 'Ethicist', emoji: '🟡', color: '#F39C12', role: 'Moral philosopher' },
    { name: 'Devils Advocate', emoji: '🟣', color: '#8E44AD', role: 'Fearless counter-arguer' },
];

/**
 * Get persona color by name.
 */
export function getPersonaColor(name) {
    const persona = PERSONAS.find(p => p.name === name);
    return persona ? persona.color : '#C9A84C';
}

/**
 * Get persona emoji by name.
 */
export function getPersonaEmoji(name) {
    const persona = PERSONAS.find(p => p.name === name);
    return persona ? persona.emoji : '⚪';
}
