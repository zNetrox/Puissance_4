export const ROWS = 6;
export const COLS = 7;

// crée une grille vide
export function createEmptyBoard() {
    let board = [] 

    for (let i = 0; i < ROWS; i++) {
        board.push([])
        for (let j = 0; j < COLS; j++) {
            board[i].push(null)
        }
    }

    return board;
}

// retourne red, yellow, ou null
export function checkWinner(board) {

  // verification horizontal
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS-3; col++) {

      const currentColor = board[row][col];
      
      if (board[row][col] !== null) {
        if (
          board[row][col] === board[row][col+1] &&
          board[row][col] === board[row][col+2] &&
          board[row][col] === board[row][col+3]
        ) {
          return currentColor
        }
      }
    }
  }

  // verification vertical
  for (let row = 0; row < ROWS-3; row++) {
    for (let col = 0; col < COLS; col++) {

      const currentColor = board[row][col];
      
      if (board[row][col] !== null) {
        if (
          board[row][col] === board[row+1][col] &&
          board[row][col] === board[row+2][col] &&
          board[row][col] === board[row+3][col]
        ) {
          return currentColor
        }
      }
    }
  }

  // verification diagonal (gauche a droite | haut vers le bas)
  // on ne peut pas faire de diagonale sur les 3 cases de droite et du bas
  for (let row = 0; row < ROWS-3; row++) {
    for (let col = 0; col < COLS-3; col++) {

      const currentColor = board[row][col];
      
      if (board[row][col] !== null) {
        if (
          board[row][col] === board[row+1][col+1] &&
          board[row][col] === board[row+2][col+2] &&
          board[row][col] === board[row+3][col+3]
        ) {
          return currentColor
        }
      }
    }
  }

  // verification diagonal (gauche a droite | bas vers le haut)
  // on ne peut pas faire de diagonale sur les 3 cases de droite et du haut
  for (let row = 3; row < ROWS; row++) {
      for (let col = 0; col < COLS - 3; col++) {
          
          const currentColor = board[row][col];

          if (currentColor !== null) {
              if (
                  currentColor === board[row - 1][col + 1] &&
                  currentColor === board[row - 2][col + 2] &&
                  currentColor === board[row - 3][col + 3]
              ) {
                  return currentColor;
              }
          }
      }
  }  

  return null; 
  
}


// trouve la première ligne vide pour une colonne
// retourne l'index de la ligne ou -1 si la colonne est pleine
export function getAvailableRow(board, colIndex) {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][colIndex] === null) {
      return row;
    }
  }
  return -1;
}

// verifie si la grille est pleine (Match nul)
export function checkDraw(board) {
  // si la ligne du haut est remplie on retourne true
  return board[0].every(caseValue => caseValue !== null);
}