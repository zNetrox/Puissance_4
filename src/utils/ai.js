import { ROWS, COLS, getAvailableRow } from './gameLogic.js';

// --------------------
//    configuration
// --------------------

// profondeur de recherche + probabilité de jouer un coup au hasard
export const DIFFICULTIES = {
    easy:   { depth: 2, randomChance: 0.3 },
    medium: { depth: 4, randomChance: 0 },
    hard:   { depth: 6, randomChance: 0 },
};

const WIN_SCORE = 100000;

// on teste d'abord les colonnes du centre (meilleur élagage + meilleurs coups)
const COLUMN_ORDER = [3, 2, 4, 1, 5, 0, 6];

// --------------------
//    helpers
// --------------------

// verifie si le jeton qui vient d'être posé en (row, col) crée un alignement de 4
function isWinningMove(board, row, col, color) {
    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];

    for (const [dRow, dCol] of directions) {
        let count = 1;

        // on compte dans les deux sens
        for (const sign of [1, -1]) {
            let r = row + dRow * sign;
            let c = col + dCol * sign;

            while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === color) {
                count++;
                r += dRow * sign;
                c += dCol * sign;
            }
        }

        if (count >= 4) return true;
    }

    return false;
}

// donne un score a une fenetre de 4 cases
function scoreWindow(cells, color, opponent) {
    let mine = 0;
    let theirs = 0;
    let empty = 0;

    for (const cell of cells) {
        if (cell === color) mine++;
        else if (cell === opponent) theirs++;
        else empty++;
    }

    if (mine === 3 && empty === 1) return 5;
    if (mine === 2 && empty === 2) return 2;
    if (theirs === 3 && empty === 1) return -4;

    return 0;
}

// evalue la grille du point de vue de `color`
function evaluate(board, color, opponent) {
    let score = 0;

    // bonus pour la colonne du centre
    for (let row = 0; row < ROWS; row++) {
        if (board[row][3] === color) score += 3;
        else if (board[row][3] === opponent) score -= 3;
    }

    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];

    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            for (const [dRow, dCol] of directions) {
                const endRow = row + dRow * 3;
                const endCol = col + dCol * 3;

                if (endRow < 0 || endRow >= ROWS || endCol < 0 || endCol >= COLS) continue;

                const cells = [];
                for (let i = 0; i < 4; i++) {
                    cells.push(board[row + dRow * i][col + dCol * i]);
                }

                score += scoreWindow(cells, color, opponent);
            }
        }
    }

    return score;
}

// negamax avec elagage alpha-beta
// renvoie le score du point de vue du joueur `color` qui doit jouer
function negamax(board, depth, alpha, beta, color, opponent) {
    if (depth === 0) return evaluate(board, color, opponent);

    let best = -Infinity;
    let hasMoved = false;

    for (const col of COLUMN_ORDER) {
        const row = getAvailableRow(board, col);
        if (row === -1) continue;

        hasMoved = true;
        board[row][col] = color;

        // une victoire rapide vaut plus qu'une victoire tardive (+ depth)
        const score = isWinningMove(board, row, col, color)
            ? WIN_SCORE + depth
            : -negamax(board, depth - 1, -beta, -alpha, opponent, color);

        board[row][col] = null;

        if (score > best) best = score;
        if (best > alpha) alpha = best;
        if (alpha >= beta) break;
    }

    // grille pleine = match nul
    return hasMoved ? best : 0;
}

// --------------------
//    fonction publique
// --------------------

/**
 * renvoie l'index de la colonne que l'ordinateur doit jouer
 * @param {Array} board la grille actuelle (elle n'est pas modifiée)
 * @param {string} aiColor la couleur de l'ordinateur
 * @param {string} opponentColor la couleur du joueur
 * @param {"easy"|"medium"|"hard"} difficulty
 * @returns {number} index de colonne (-1 si aucun coup possible)
 */
export function getBestMove(board, aiColor, opponentColor, difficulty = "medium") {
    const { depth, randomChance } = DIFFICULTIES[difficulty] || DIFFICULTIES.medium;

    // on travaille sur une copie pour ne jamais toucher à l'état React
    const workBoard = board.map(row => [...row]);

    const validCols = COLUMN_ORDER.filter(col => getAvailableRow(workBoard, col) !== -1);
    if (validCols.length === 0) return -1;

    // mode facile : parfois un coup au hasard
    if (Math.random() < randomChance) {
        return validCols[Math.floor(Math.random() * validCols.length)];
    }

    let bestScore = -Infinity;
    let bestCols = [];

    for (const col of validCols) {
        const row = getAvailableRow(workBoard, col);
        workBoard[row][col] = aiColor;

        const score = isWinningMove(workBoard, row, col, aiColor)
            ? WIN_SCORE + depth
            : -negamax(workBoard, depth - 1, -Infinity, Infinity, opponentColor, aiColor);

        workBoard[row][col] = null;

        if (score > bestScore) {
            bestScore = score;
            bestCols = [col];
        } else if (score === bestScore) {
            bestCols.push(col);
        }
    }

    // en cas d'égalité on choisit au hasard pour que l'IA ne soit pas prévisible
    return bestCols[Math.floor(Math.random() * bestCols.length)];
}