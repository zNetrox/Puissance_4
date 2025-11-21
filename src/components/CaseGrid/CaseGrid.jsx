import React from 'react';
import styles from './CaseGrid.module.css';

function CaseGrid({playerColor}) {
    // ne met pas de classe si la case n'a pas de couleur
    if (playerColor === undefined) {
        playerColor = ''
    }

    return (
        <div className={[
            styles.box, 
            styles[playerColor]
        ].join(' ')}>
            <div className={styles.hole}></div>
        </div>
    )
}

export default CaseGrid;