import React from 'react';
import { motion } from 'framer-motion';
import styles from './Transition.module.css';

const leftTransitionValues = {
  initial: { x: 0 },
  animate: { x: "-100%", transition: { duration: 0.5, delay: 0.2, ease: "easeInOut" } },
  exit: { x: 0, transition: { duration: 0.5, ease: "easeInOut" } }
};

const rightTransitionValues = {
  initial: { x: 0 },
  animate: { x: "100%", transition: { duration: 0.5, delay: 0.2, ease: "easeInOut" } },
  exit: { x: 0, transition: { duration: 0.5, ease: "easeInOut" } }
};

// On crée le composant
const Transition = () => {
  return (
    <>
      <motion.div
        className={styles.transition_left}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={leftTransitionValues}
      />
      <motion.div
        className={styles.transition_right}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={rightTransitionValues}
      />
    </>
  );
};

// On n'oublie pas de l'exporter !
export default Transition;