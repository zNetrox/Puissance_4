import { useState, useEffect } from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'
import GameGrid from '../components/GameGrid/GameGrid.jsx'
import EndGameInterface from '../components/EndGameInterface/EndGameInterface.jsx'
import styles from './Game.module.css';
import Transition from '../components/transition/transition.jsx'
import { setGameState, getGameState } from '../utils/storage.js';
import { redColor, yellowColor, createEmptyBoard, getAvailableRow, checkWinner, checkDraw, winCounterDisplay, getNameByColor, switchColorCurrentPlayer, resolveStartingColor } from '../utils/gameLogic.js';
import { animFallingCoin, resetColorCoin } from '../utils/animation.js';
import { useComputerPlayer } from '../hooks/useComputerPlayer.js';

// le joueur est rouge, l'ordinateur est jaune
const playerColor = redColor;
const computerColor = yellowColor;
const nameComputer = "Ordinateur";

// "easy" | "medium" | "hard"
const AI_DIFFICULTY = "medium";

// recupere la sauvegarde du localStorage (ou un objet vide)
const loadSaved = () => getGameState("solo") || {};

function GameSolo() {

    const [board, setBoard] = useState(() => loadSaved().board || createEmptyBoard())
    const [colorCurrentPlayer, setColorCurrentPlayer] = useState(() => loadSaved().colorCurrentPlayer || playerColor)
    const [winner, setWinner] = useState(() => loadSaved().winner || null)
    const [namePlayer, setNamePlayer] = useState(() => loadSaved().namePlayer || "Toi")
    const [nbWinPlayer, setNbWinPlayer] = useState(() => Number(loadSaved().nbWinPlayer) || 0)
    const [nbWinComputer, setNbWinComputer] = useState(() => Number(loadSaved().nbWinComputer) || 0)
    const [startingColor, setStartingColor] = useState(() => loadSaved().startingColor || playerColor)
    const [isGameInProgress, setIsGameInProgress] = useState(() => loadSaved().isGameInProgress || false)
    const [activeSettings, setActiveSettings] = useState(false)

    // permet de bloquer les clics pendant l'animation
    const [canPlay, setCanPlay] = useState(true);

    const isComputerTurn = colorCurrentPlayer === computerColor;
    const nameCurrentPlayer = isComputerTurn ? nameComputer : namePlayer;


    // sauvegarde du jeu : a chaque changement on met a jour le localStorage
    useEffect(() => {
        setGameState("solo", {
            board,
            colorCurrentPlayer,
            winner,
            namePlayer,
            nbWinPlayer,
            nbWinComputer,
            isGameInProgress,
            startingColor
        })
    }, [board, colorCurrentPlayer, winner, namePlayer, nbWinPlayer, nbWinComputer, isGameInProgress, startingColor]);


    const startGame = () => {
        setIsGameInProgress(true);
        setActiveSettings(false);
        setColorCurrentPlayer(resolveStartingColor(startingColor));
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
        const nextColorGame = resolveStartingColor(startingColor, true);

        // defini le premier joueur de la nouvelle partie
        setColorCurrentPlayer(nextColorGame);

        // pour garder le mode random actif on ne touche pas a startingColor
        if (startingColor !== "random") {
            setStartingColor(nextColorGame);
        }
    }


    // joue un coup (utilisé par le joueur ET par l'ordinateur)
    const playMove = (colIndex, color) => {
        const rowIndex = getAvailableRow(board, colIndex)

        // si la colonne est pleine on fait rien
        if (rowIndex === -1) return

        setCanPlay(false)

        // animation du jeton qui tombe
        animFallingCoin(color, rowIndex, colIndex)

        // on attend la fin de l'animation
        setTimeout(() => {
            // on copie aussi chaque ligne pour ne jamais modifier le state directement
            const newBoard = board.map(row => [...row])
            newBoard[rowIndex][colIndex] = color
            setBoard(newBoard)

            const newWinner = checkWinner(newBoard)

            if (newWinner !== null) {
                setWinner(newWinner)
                switchStartingColor()

                if (newWinner === playerColor) {
                    setNbWinPlayer(nb => nb + 1)
                } else {
                    setNbWinComputer(nb => nb + 1)
                }

            } else if (checkDraw(newBoard)) {
                setWinner("draw")
                switchStartingColor()

            } else {
                setColorCurrentPlayer(switchColorCurrentPlayer(color))
                setCanPlay(true)
            }

            // enleve le coin d'animation
            resetColorCoin()
        }, 400)
    }

    // clic du joueur
    const handlePlay = (colIndex) => {
        if (!canPlay || winner || isComputerTurn) return
        playMove(colIndex, playerColor)
    }

    // tour de l'ordinateur
    useComputerPlayer({
        enabled: canPlay && !winner && isComputerTurn,
        board,
        computerColor,
        playerColor,
        difficulty: AI_DIFFICULTY,
        onPlay: (colIndex) => playMove(colIndex, computerColor),
    })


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
                        colorCoin={playerColor}
                        namePlayer={namePlayer}
                        text={winCounterDisplay(nbWinPlayer)}
                    />

                    <InformationCard
                        colorCoin={computerColor}
                        namePlayer={nameComputer}
                        text={winCounterDisplay(nbWinComputer)}
                    />
                </div>

                <div className={styles.grid_container}>
                    <GameGrid
                        board={board}
                        onPlay={handlePlay}
                    />
                </div>

                <div className={styles.turn_indicator}>
                    <InformationCard
                        colorCoin={colorCurrentPlayer}
                        namePlayer={nameCurrentPlayer}
                        text={isComputerTurn ? "Je réfléchis..." : "C'est ton tour !"}
                    />
                </div>

                <button
                    className={styles.settings_btn}
                    onClick={() => setActiveSettings(true)}
                >
                    <img src="/icons/settings.svg" alt="icon settings" />
                </button>
            </div>

            <img className={styles.color_stroke_1} src="/assets/color-stroke-3.svg" alt="" />
            <img className={styles.color_stroke_2} src="/assets/color-stroke-4.svg" alt="" />
            <Transition />
        </main>
    );
}

export default GameSolo;
