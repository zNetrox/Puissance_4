import { React, useState  } from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'
import GameGrid from '../components/GameGrid/GameGrid.jsx'
import styles from './Game.module.css';

import { createEmptyBoard, getAvailableRow, checkWinner, checkDraw } from '../utils/gameLogic.js';

function GameVersus() {
    let colorCurrentPlayerTurn = "red"
    let nameCurrentPlayerTurn = "Player 1"
    let nameRedPlayer ="Player 1"
    let nameYellowPlayer ="Player 2"
    let nbWinRedPlayer = 0
    let nbWinYellowPlayer = 5

    const [board, setBoard] = useState(createEmptyBoard())
    const [currentPlayer, setCurrentPlayer] = useState('red')
    const [winner, setWinner] = useState(null);

    const switchCurrentPlayer = () => {
        if(currentPlayer === "red") {
            setCurrentPlayer("yellow")
        } else {
            setCurrentPlayer("red")
        }
    }

    // on met le handlePlay ici pour pouvoir utiliser les variables local
    const handlePlay = (colIndex) => {
        // si un joueur a gagné
        if (winner) {
            return
        }

        const rowIndex = getAvailableRow(board, colIndex)

        // si la colonne est pleine on fait rien
        if (rowIndex === -1) {
            return
        }

        // on duplique la board pour pouvoir mettre l'ancienne a jour
        // on est obligé d'utiliser le setter
        const duplicateBoard = [...board]

        duplicateBoard[rowIndex][colIndex] = currentPlayer; // ajouter la couleur du joueur sur la case joué

        setBoard(duplicateBoard)

        //console.log(duplicateBoard)

        // fin de tour
        const newWinner = checkWinner(duplicateBoard)
        
        if (newWinner !== null) {
            setWinner(newWinner)

            // mise a jour les score
            if(newWinner === "red") {
                nbWinRedPlayer++
            } else if (newWinner === "yellow") {
                nbWinYellowPlayer++
            } else {
                throw new Error(`Le vainceur n'est pas d'une couleur valide ${newWinner}`);
            }


        } else if (checkDraw(duplicateBoard)) {
            // mettre l'interface de draw
        } else {
            switchCurrentPlayer()
        }
    };

    const winCounter = (nbWin) => {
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
                        namePlayer={nameRedPlayer}
                        text={winCounter(nbWinRedPlayer)}
                    />
                    <InformationCard 
                        colorCoin="yellow"
                        namePlayer={nameYellowPlayer}
                        text={winCounter(nbWinYellowPlayer)}
                    />
                </div>

                <div className={styles.grid_container}>
                    {/* on met la fonction pour la recuperer dans GameGrid */}
                    <GameGrid 
                        board={board}
                        onPlay={handlePlay} 
                    />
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