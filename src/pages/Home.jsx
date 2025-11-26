import React from 'react';
import GameSelectionCard from '../components/GameSelectionCard/GameSelectionCard.jsx'
import Transition from '../components/transition/transition.jsx'
import styles from './Home.module.css';
import { clearGameState } from '../utils/storage.js';

function Home() {
    return (
        <main className={styles.home_page}>
            <h1>HOME</h1>
            <GameSelectionCard 
                link="GameVersus"
                nameImg="2-coins.svg"
                title="Versus"
                nbPlayer="2 Joueurs"
                description="Affrontez un ami sur le même écran. Le premier qui aligne 4 jetons gagne la partie !"
            />
            <GameSelectionCard
                link="/" // GameSolo
                nameImg="red-coin.svg" 
                title="Solo" 
                nbPlayer="1 Joueur"
                description="Mesurez-vous à l'intelligence artificielle. Défiez l'ordinateur et testez vos stratégies ! (En cours de production !)" 
                strokeImg="color-cross.svg" 
            />

            <div className={styles.reset_btn_container}>
                <button onClick={() => {
                    clearGameState("versus")
                    clearGameState("solo")
                }}>Réinitialiser les données</button>
            </div>

            <img className={styles.color_stroke_1}  src="/assets/color-stroke-1.svg" alt="" />
            <img className={styles.color_stroke_2}  src="/assets/color-stroke-2.svg" alt="" />
            <Transition />
        </main>
    );
}

export default Home