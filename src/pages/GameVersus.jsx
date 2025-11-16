import React from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'
import GameGrid from '../components/GameGrid/GameGrid.jsx'
import styles from './Game.module.css';

function GameVersus() {
    let colorCurrentPlayerTurn = "red"
    let nameCurrentPlayerTurn = "Player 1"
    let namePlayer1="Player 1"
    let namePlayer2="Player 2"
    let nbWinPlayer1= 0
    let nbWinPlayer2= 5

    function winText(nbWin) {
        if(nbWin >= 2) {
            return `${nbWin} Victoires`
        }
        return `${nbWin} Victoire`
    }

    return (
        <main className={styles.game_page}>
            <SettingsMenu mode="versus" />

            <div className={styles.game_interface}>
                <div className={styles.player_wins}>
                    <InformationCard 
                        colorCoin="red"
                        namePlayer={namePlayer1}
                        text={winText(nbWinPlayer1)}
                    />
                    <InformationCard 
                        colorCoin="yellow"
                        namePlayer={namePlayer2}
                        text={winText(nbWinPlayer2)}
                    />
                </div>

                <div className={styles.grid_container}>
                    <GameGrid />
                </div>

                <div className={styles.turn_indicator}>
                    <InformationCard 
                        colorCoin={colorCurrentPlayerTurn}
                        namePlayer={nameCurrentPlayerTurn}
                        text="C'est ton tour !"
                    />
                </div>

                <button className={styles.settings_btn} >
                    <img src="/icons/settings.svg" alt="icon settings" />
                </button>
            </div>
           
        </main>
    );
}

export default GameVersus