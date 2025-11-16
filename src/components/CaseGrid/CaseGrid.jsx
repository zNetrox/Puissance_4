import React from 'react';
import styles from './CaseGrid.module.css';
import { div } from 'framer-motion/client';

function CaseGrid(props) {
    return (
        <div className={styles.box}>
            <div className={styles.hole}></div>
        </div>
    )
}

export default CaseGrid;