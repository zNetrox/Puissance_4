import React from 'react';
import styles from './GameGrid.module.css';
import CaseGrid from '../CaseGrid/CaseGrid.jsx';

function GameGrid({ board, onPlay }) {
    
    if (!board) {
        throw new Error("Le board n'existe pas");
    }

    return (
        <div className={styles.grid}>
            
            {/* on utilise une seule piece pour toutes les animation 
            etape : aniamtion de la piece avec une piece de substitution -> ajout de la couleur dans la case -> enlever la piece d'animation*/}
            <div className="coin"></div>

            {board.map((row, rowIndex) => (
                <div className={styles.row} key={rowIndex}> {/* la key permet de mettre la div en etat "dynamique" */}
                    
                    {row.map((cell, colIndex) => (
                        
                        <div 
                            key={colIndex} 
                            onClick={() => onPlay(colIndex)}
                        >
                            <CaseGrid playerColor={cell} /> 
                        </div>

                    ))}
                </div>
            ))}
        </div>
    );
}

export default GameGrid;