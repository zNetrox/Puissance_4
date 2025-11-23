import { React, useState, useEffect } from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'
import GameGrid from '../components/GameGrid/GameGrid.jsx'
import EndGameInterface from '../components/EndGameInterface/EndGameInterface.jsx'
import styles from './Game.module.css';

import { setGameState, getGameState, clearGameState } from '../utils/storage.js';
import { createEmptyBoard, getAvailableRow, checkWinner, checkDraw } from '../utils/gameLogic.js';

// recupere les valeurs du localStorage ou les initialise
const getBoard = () => (getGameState("versus") || {}).board || createEmptyBoard();
const getColorCurrentPlayerTurn = () => (getGameState("versus") || {}).colorCurrentPlayerTurn || "red";
const getWinner = () => (getGameState("versus") || {}).winner || null;
const getNameRedPlayer = () => (getGameState("versus") || {}).nameRedPlayer || "";
const getNameYellowPlayer = () => (getGameState("versus") || {}).nameYellowPlayer || "";
const getNameCurrentPlayerTurn = () => (getGameState("versus") || {}).nameCurrentPlayerTurn || "";
const getNbWinRedPlayer = () => Number((getGameState("versus") || {}).nbWinRedPlayer) || 0;
const getNbWinYellowPlayer = () => Number((getGameState("versus") || {}).nbWinYellowPlayer) || 0;
const getIsGameInProgress = () => Number((getGameState("versus") || {}).isGameInProgress) || false;
const getStartingColor = () => Number((getGameState("versus") || {}).startingColor) || "random";

function GameVersus() {

    const [board, setBoard] = useState(getBoard())
    const [colorCurrentPlayerTurn, setColorCurrentPlayerTurn] = useState(getColorCurrentPlayerTurn())
    const [winner, setWinner] = useState(getWinner());
    const [nameRedPlayer , setNameRedPlayer] = useState(getNameRedPlayer())
    const [nameYellowPlayer , setNameYellowPlayer] = useState(getNameYellowPlayer())
    const [nameCurrentPlayerTurn , setNameCurrentPlayerTurn] = useState(getNameCurrentPlayerTurn())
    const [nbWinRedPlayer , setNbWinRedPlayer] = useState(getNbWinRedPlayer())
    const [nbWinYellowPlayer , setNbWinYellowPlayer] = useState(getNbWinYellowPlayer())
    const [startingColor , setStartingColor] = useState(getStartingColor())
    const [isGameInProgress, setIsGameInProgress] = useState(getIsGameInProgress());
    const [activeSettings , setActiveSettings] = useState(false)

    // sauvgarde du jeu
    // a chaque changement on met a jour le localStorage
    useEffect(() => {
        setGameState("versus", {
            board: board, 
            colorCurrentPlayerTurn: colorCurrentPlayerTurn, 
            winner: winner,
            nameRedPlayer: nameRedPlayer,
            nameYellowPlayer: nameYellowPlayer,
            nameCurrentPlayerTurn : nameCurrentPlayerTurn,
            nbWinRedPlayer: nbWinRedPlayer,
            nbWinYellowPlayer: nbWinYellowPlayer,
            isGameInProgress: isGameInProgress,
            startingColor: startingColor
        })
    }, [board, colorCurrentPlayerTurn, winner, nameRedPlayer, nameYellowPlayer, nameCurrentPlayerTurn, nbWinRedPlayer, nbWinYellowPlayer, isGameInProgress, startingColor]);


    const startGame = () => {
        setIsGameInProgress(true);
        setActiveSettings(false);

        let colorToStart = startingColor;

        if (startingColor === "random") {
            // Pile ou face (0 ou 1)
            colorToStart = Math.random() < 0.5 ? "red" : "yellow";
        }
        
        setColorCurrentPlayerTurn(colorToStart);
        // on met à jour le nom du joueur qui commence
        if(colorCurrentPlayerTurn === "red") {
            setNameCurrentPlayerTurn(nameYellowPlayer)
        } else {
            setNameCurrentPlayerTurn(nameRedPlayer)
        }
    }
    

    const resetWins = () => {
        setNbWinRedPlayer(0)
        setNbWinYellowPlayer(0)
    }


    const restartGame = () => {
        setWinner(null)
        setBoard(createEmptyBoard())
    }

    const switchStartingColor = () => {
        let nextColorGame;

        if(startingColor === "red") {
            nextColorGame = "yellow";
            
        } else if (startingColor === "yellow") {
            nextColorGame = "red";

        } else if (startingColor === "random") {
            if (Math.random() < 0.5) {
                nextColorGame = "red"
            } else {
                nextColorGame = "yellow"
            }

        } else {
            throw new Error(`"Couleur invalide: ${startingColor}`)
        }

        // on met la couleur
        setStartingColor(nextColorGame)
        setColorCurrentPlayerTurn(nextColorGame);
        if(colorCurrentPlayerTurn === "red") {
            setNameCurrentPlayerTurn(nameYellowPlayer)
        } else {
            setNameCurrentPlayerTurn(nameRedPlayer)
        }
    }

    const switchCurrentPlayer = () => {
        if(colorCurrentPlayerTurn === "red") {
            setColorCurrentPlayerTurn("yellow")
            setNameCurrentPlayerTurn(nameYellowPlayer)
        } else {
            setColorCurrentPlayerTurn("red")
            setNameCurrentPlayerTurn(nameRedPlayer)
        }
    }

    const getWinnerName = () => {
        if(winner === "red") {
            return nameRedPlayer || "Le joueur rouge"
        } else if(winner === "yellow") {    
            return nameYellowPlayer || "Le joueur jaune"
        } else {
            throw new Error(`Le vainceur n'est pas valide : ${winner}`);
        }
    }

    // on met le handlePlay ici pour pouvoir utiliser les variables local
    const handlePlay = (colIndex) => {

        // si un joueur a gagné
        if (winner) {
            return
        }

        // recupere la collone sur laquel on joue
        const rowIndex = getAvailableRow(board, colIndex)

        // si la colonne est pleine on fait rien
        if (rowIndex === -1) {
            return
        }

        // on duplique la board pour pouvoir mettre l'ancienne a jour
        // on est obligé d'utiliser le setter
        const duplicateBoard = [...board]

        duplicateBoard[rowIndex][colIndex] = colorCurrentPlayerTurn; // ajouter la couleur du joueur sur la case joué

        setBoard(duplicateBoard)

        // fin de tour
        const newWinner = checkWinner(duplicateBoard)
        
        if (newWinner !== null) {
            setWinner(newWinner)
            switchStartingColor()

            // mise a jour les score
            if(newWinner === "red") {
                let nbWin = nbWinRedPlayer
                setNbWinRedPlayer(nbWin+1)
            } else if (newWinner === "yellow") {
                let nbWin = nbWinYellowPlayer
                setNbWinYellowPlayer(nbWin+1)
            } else {
                throw new Error(`Le vainceur n'est pas d'une couleur valide ${newWinner}`);
            }

        } else if (checkDraw(duplicateBoard)) {
            setWinner("draw")
            switchStartingColor()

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
            
            {(winner === "red" || winner === "yellow") && (
                <EndGameInterface 
                    restart={restartGame}
                    winnerName={getWinnerName()}
                    interfaceName={"win"}
                />
            )}

            {winner === "draw" && (
                <EndGameInterface 
                    restart={restartGame}
                    winnerName={null}
                    interfaceName={"draw"}
                />
            )}

            <SettingsMenu 
                game={{ board: board, isGameInProgress: isGameInProgress, setIsGameInProgress: setIsGameInProgress, isSettingOpen: activeSettings, onCloseSettings: () => setActiveSettings(false) }}
                    
                players={{
                    red: { name: nameRedPlayer, setName: setNameRedPlayer, wins: nbWinRedPlayer },
                    yellow: { name: nameYellowPlayer, setName: setNameYellowPlayer, wins: nbWinYellowPlayer }
                }}

                actions={{ startGame, restartGame, resetWins }}
                    
                settings={{ startingColor, setStartingColor, mode: "versus" }}
            />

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

                <button 
                    className={styles.settings_btn} 
                    onClick={() => setActiveSettings(true)}
                >
                    <img src="/icons/settings.svg" alt="icon settings" />
                </button>
            </div>
        </main>
    );
}

export default GameVersus