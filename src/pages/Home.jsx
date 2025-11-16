import React from 'react';
import GameSelectionCard from '../components/GameSelectionCard/GameSelectionCard.jsx'
import styles from './Home.module.css';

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
                link="GameSolo"
                nameImg="red-coin.svg" 
                title="Solo" 
                nbPlayer="1 Joueur"
                description="Mesurez-vous à l'intelligence artificielle. Défiez l'ordinateur et testez vos stratégies !" 
                strokeImg="color-cross.svg" 
            />

        </main>
    );
}

export default Home