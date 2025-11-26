import { React, useState, useEffect } from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'
import GameGrid from '../components/GameGrid/GameGrid.jsx'
import EndGameInterface from '../components/EndGameInterface/EndGameInterface.jsx'
import styles from './Game.module.css';
import Transition from '../components/transition/transition.jsx'
import { setGameState, getGameState } from '../utils/storage.js';
import { redColor, yellowColor, createEmptyBoard, getAvailableRow, checkWinner, checkDraw, winCounterDisplay, getNameByColor, switchColorCurrentPlayer, resolveStartingColor } from '../utils/gameLogic.js';
import { animFallingCoin, resetColorCoin } from '../utils/animation.js';

// recupere les valeurs du localStorage ou les initialise
const getBoard = () => (getGameState("solo") || {}).board || createEmptyBoard();
const getColorCurrentPlayer = () => (getGameState("solo") || {}).colorCurrentPlayer || redColor;
const getWinner = () => (getGameState("solo") || {}).winner || null;
const getNamePlayer = () => (getGameState("solo") || {}).nameRedPlayer || "Toi";
const getNbWinPlayer = () => Number((getGameState("solo") || {}).nbWinYellowPlayer) || 0;
const getNbWinComputer = () => Number((getGameState("solo") || {}).nbWinRedPlayer) || 0;
const getIsGameInProgress = () => Number((getGameState("solo") || {}).isGameInProgress) || false;
const getStartingColor = () => Number((getGameState("solo") || {}).startingColor) || redColor;

const nameComputer = "Ordinateur";

function GameSolo() {

    const [board, setBoard] = useState(getBoard())
    const [colorCurrentPlayer, setColorCurrentPlayer] = useState(getColorCurrentPlayer())
    const [winner, setWinner] = useState(getWinner());
    const [namePlayer , setNamePlayer] = useState(getNamePlayer())
    const [nbWinPlayer , setNbWinPlayer] = useState(getNbWinPlayer())
    const [nbWinComputer , setNbWinComputer] = useState(getNbWinComputer())
    const [startingColor , setStartingColor] = useState(getStartingColor())
    const [isGameInProgress, setIsGameInProgress] = useState(getIsGameInProgress());
    const [activeSettings , setActiveSettings] = useState(false)


    // calcul le nom du joueur courant
    const nameCurrentPlayer = colorCurrentPlayer === redColor ? nameComputer : namePlayer;
    // permet de savoir si un joueur a jouer (animation)
    const [canPlay, setCanPlay] = useState(true);
   

    // sauvgarde du jeu
    // a chaque changement on met a jour le localStorage
    useEffect(() => {
        setGameState("versus", {
            board: board,
            colorCurrentPlayer: colorCurrentPlayer,
            winner: winner,
            namePlayer: namePlayer,
            nbWinPlayer: nbWinPlayer,
            nbWinComputer: nbWinComputer,
            isGameInProgress: isGameInProgress,
            startingColor: startingColor
        })
    }, [board, colorCurrentPlayer, winner, namePlayer, nbWinPlayer, nbWinComputer, isGameInProgress, startingColor]);



    const startGame = () => {
        setIsGameInProgress(true);
        setActiveSettings(false);

        let colorToStart = resolveStartingColor(startingColor);

        setColorCurrentPlayer(colorToStart);
    }

    const resetWins = () => {
        setNbWinPlayer(0)
        setNbWinComputer(0)
    }

    const restartGame = () => {
        setWinner(null)
        setBoard(createEmptyBoard())

        setCanPlay(true);
     }

    const switchStartingColor = () => {
        // inverse la couleur precedente ou choisit au hasard si c'est en mode random
        let nextColorGame = resolveStartingColor(startingColor, true);

        // defini le premier joueur de la nouvelle partie
        setColorCurrentPlayer(nextColorGame);

        // iverse les couleur pour rouge et jaune
        // pour garder le mode random actif on ne touche pas a startingColor
        if (startingColor !== "random") {
            setStartingColor(nextColorGame);
        }
    }


    const switchCurrentPlayer = () => {
        // switch la couleur
        setColorCurrentPlayer(switchColorCurrentPlayer(colorCurrentPlayer))
        // switch le nom
        setColorCurrentPlayer(switchColorCurrentPlayer(colorCurrentPlayer))
    }


    // on met le handlePlay ici pour pouvoir utiliser les variables local
    const handlePlay = (colIndex) => {
        if (!canPlay) return
        setCanPlay(false)

        // recupere la collone sur laquel on joue
        const rowIndex = getAvailableRow(board, colIndex)

        // si la colonne est pleine on fait rien
        if (rowIndex === -1) {
            setCanPlay(true);
            return
        }


        // animation du jetons qui tombe
        animFallingCoin(colorCurrentPlayer, rowIndex, colIndex)

        // att 500ms pour pouvoir faire l'animation
        setTimeout(() => {
            // si un joueur a gagné
            if (winner) return

            // on duplique la board pour pouvoir mettre l'ancienne a jour
            // on est obligé d'utiliser le setter
            const duplicateBoard = [...board]

            duplicateBoard[rowIndex][colIndex] = colorCurrentPlayer; // ajouter la couleur du joueur sur la case joué
            setBoard(duplicateBoard)

            // fin de tour
            const newWinner = checkWinner(duplicateBoard)
            if (newWinner !== null) {
                setWinner(newWinner)
                switchStartingColor()
                resetColorCoin()

                // mise a jour les score
                if(newWinner === redColor) {
                    let nbWin = nbWinPlayer
                    setNbWinPlayer(nbWin+1)
                } else if (newWinner === yellowColor) {
                    let nbWin = nbWinComputer
                    setNbWinComputer(nbWin+1)
                } else {
                    throw new Error(`Le vainceur n'est pas d'une couleur valide ${newWinner}`);
                }

            } else if (checkDraw(duplicateBoard)) {
                setWinner("draw")
                switchStartingColor()
                resetColorCoin()
                setCanPlay(true);
            } else {
                switchCurrentPlayer()
                setCanPlay(true);
            }

            // enleve le coin pour le responsive
            resetColorCoin()
        }, 400)
    };


    return (
        <main className={styles.game_page}>
            {(winner === redColor || winner === yellowColor) && (
                <EndGameInterface
                    restart={restartGame}
                    winnerName={getNameByColor(winner, namePlayer, nameComputer)}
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
                    red: { name: namePlayer, setName: setNamePlayer, wins: nbWinPlayer },
                    yellow: { name: nameComputer, wins: nbWinComputer }
                }}

                actions={{ startGame, restartGame, resetWins }}
                settings={{ startingColor, setStartingColor, mode: "solo" }}
            />

            <div className={styles.game_interface}>
                <div className={styles.player_wins}>
                    <InformationCard
                        colorCoin={redColor}
                        namePlayer={namePlayer}
                        text={winCounterDisplay(nbWinPlayer)}
                    />

                    <InformationCard
                        colorCoin={yellowColor}
                        namePlayer={nameComputer}
                        text={winCounterDisplay(nbWinComputer)}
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
                        colorCoin={colorCurrentPlayer}
                        namePlayer={nameCurrentPlayer}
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

            <img className={styles.color_stroke_1}  src="/assets/color-stroke-3.svg" alt="" />
            <img className={styles.color_stroke_2}  src="/assets/color-stroke-4.svg" alt="" />.
            <Transition />
        </main>
    );
}

export default GameSolo;