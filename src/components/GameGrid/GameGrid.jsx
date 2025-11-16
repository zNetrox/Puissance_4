import React from 'react';
import styles from './GameGrid.module.css';
import { div } from 'framer-motion/client';
import CaseGrid from '../CaseGrid/CaseGrid.jsx'

function GameGrid() {
    let nbRows = 6
    let nbColumns = 7

    return (
        <div className={styles.grid}>
            <div className={styles.coin}>

            </div>


            {Array(nbColumns).fill(null).map(() => (
                <div>
                {Array(nbRows).fill(null).map(() => (
                    <CaseGrid />
                ))}
                </div>
            ))}
        </div>
    )
}

export default GameGrid;