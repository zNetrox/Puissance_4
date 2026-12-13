import { useEffect, useRef } from 'react';
import { getBestMove } from '../utils/ai.js';

/**
 * fait jouer l'ordinateur quand `enabled` est vrai
 *
 * @param {Object} options
 * @param {boolean} options.enabled true quand c'est le tour de l'ordinateur et qu'il peut jouer
 * @param {Array} options.board la grille actuelle
 * @param {string} options.computerColor couleur de l'ordinateur
 * @param {string} options.playerColor couleur du joueur
 * @param {"easy"|"medium"|"hard"} options.difficulty
 * @param {(colIndex: number) => void} options.onPlay appelée avec la colonne choisie
 * @param {number} options.delay temps de "réflexion" en ms (pour que ce soit plus naturel)
 */
export function useComputerPlayer({
    enabled,
    board,
    computerColor,
    playerColor,
    difficulty = "medium",
    onPlay,
    delay = 600,
}) {
    // on garde toujours la dernière version de onPlay sans relancer l'effet
    const onPlayRef = useRef(onPlay);
    useEffect(() => {
        onPlayRef.current = onPlay;
    }, [onPlay]);

    useEffect(() => {
        if (!enabled) return;

        const timer = setTimeout(() => {
            const colIndex = getBestMove(board, computerColor, playerColor, difficulty);
            if (colIndex !== -1) onPlayRef.current(colIndex);
        }, delay);

        // si l'état change pendant la "réflexion" on annule
        return () => clearTimeout(timer);
    }, [enabled, board, computerColor, playerColor, difficulty, delay]);
}