import { useState, useRef, useCallback, useEffect } from 'react';
import { debounce } from '../utils/helpers';

/**
 * Manthana.AI — useDebate Hook
 * Manages WebSocket connection, debate state machine, and event dispatching.
 *
 * States: idle → loading → debating → synthesis → verdict
 */

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/debate';

const initialState = {
    phase: 'idle',           // idle | loading | debating | synthesis | verdict
    topic: '',
    currentRound: 0,
    activePersona: null,     // Currently speaking persona name
    arguments: [],            // All arguments from all rounds
    currentChunks: {},        // { personaName: "streaming text..." }
    scores: {},               // { personaName: score }
    verdict: null,            // Final synthesis verdict JSON
    error: null,
    isConnected: false,
};

export function useDebate() {
    const [state, setState] = useState(initialState);
    const wsRef = useRef(null);
    const reconnectTimer = useRef(null);

    // ── WebSocket Connection ──
    const connect = useCallback(() => {
        if (wsRef.current?.readyState === WebSocket.OPEN) return;

        try {
            const ws = new WebSocket(WS_URL);

            ws.onopen = () => {
                console.log('🔌 WebSocket connected');
                setState(prev => ({ ...prev, isConnected: true, error: null }));
            };

            ws.onclose = () => {
                console.log('🔌 WebSocket disconnected');
                setState(prev => ({ ...prev, isConnected: false }));
                // Attempt reconnect after 3 seconds
                reconnectTimer.current = setTimeout(connect, 3000);
            };

            ws.onerror = (err) => {
                console.error('WebSocket error:', err);
                setState(prev => ({
                    ...prev,
                    error: 'Connection lost. Attempting to reconnect...',
                }));
            };

            ws.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    handleMessage(message);
                } catch (e) {
                    console.error('Failed to parse message:', e);
                }
            };

            wsRef.current = ws;
        } catch (err) {
            console.error('Failed to connect:', err);
            setState(prev => ({
                ...prev,
                error: 'Failed to connect to debate server.',
            }));
        }
    }, []);

    // ── Message Handler ──
    const handleMessage = useCallback(
        debounce((message) => {
            const { type, data } = message;

            switch (type) {
                case 'debate_started':
                    setState(prev => ({
                        ...prev,
                        phase: 'debating',
                        currentRound: data.round,
                        currentChunks: {},
                        error: null,
                    }));
                    break;

                case 'argument_chunk':
                    setState(prev => ({
                        ...prev,
                        activePersona: data.persona,
                        currentChunks: {
                            ...prev.currentChunks,
                            [data.persona]: (prev.currentChunks[data.persona] || '') + data.chunk,
                        },
                    }));
                    break;

                case 'argument_complete':
                    setState(prev => ({
                        ...prev,
                        activePersona: null,
                        arguments: [
                            ...prev.arguments,
                            {
                                persona: data.persona,
                                argument: data.full_argument,
                                score: data.score,
                                round: data.round,
                            },
                        ],
                        scores: {
                            ...prev.scores,
                            [data.persona]: data.score,
                        },
                        currentChunks: {
                            ...prev.currentChunks,
                            [data.persona]: '', // Clear streaming chunks
                        },
                    }));
                    break;

                case 'round_complete':
                    setState(prev => ({
                        ...prev,
                        currentRound: data.round,
                        activePersona: null,
                        currentChunks: {},
                    }));
                    break;

                case 'synthesis_started':
                    setState(prev => ({
                        ...prev,
                        phase: 'synthesis',
                        activePersona: null,
                        currentChunks: {},
                    }));
                    break;

                case 'synthesis_complete':
                    setState(prev => ({
                        ...prev,
                        phase: 'verdict',
                        verdict: data.verdict_json,
                    }));
                    break;

                case 'debate_error':
                    setState(prev => ({
                        ...prev,
                        error: data.message,
                    }));
                    break;

                default:
                    console.log('Unknown event:', type);
            }
        }, 16), // ~60fps debounce
        [],
    );

    // ── Start Debate ──
    const startDebate = useCallback((topic) => {
        if (!topic.trim()) return false;

        if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
            connect();
            // Wait a moment for connection then retry
            setTimeout(() => {
                if (wsRef.current?.readyState === WebSocket.OPEN) {
                    wsRef.current.send(JSON.stringify({ topic }));
                    setState(prev => ({
                        ...initialState,
                        phase: 'loading',
                        topic,
                        isConnected: true,
                    }));
                } else {
                    setState(prev => ({
                        ...prev,
                        error: 'Unable to connect to server. Please try again.',
                    }));
                }
            }, 1000);
            return true;
        }

        wsRef.current.send(JSON.stringify({ topic }));
        setState({
            ...initialState,
            phase: 'loading',
            topic,
            isConnected: true,
        });
        return true;
    }, [connect]);

    // ── Reset ──
    const resetDebate = useCallback(() => {
        setState(prev => ({
            ...initialState,
            isConnected: prev.isConnected,
        }));
    }, []);

    // ── Connect on mount ──
    useEffect(() => {
        connect();
        return () => {
            clearTimeout(reconnectTimer.current);
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, [connect]);

    return {
        ...state,
        startDebate,
        resetDebate,
        connect,
    };
}
