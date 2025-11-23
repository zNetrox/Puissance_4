import { div, main} from 'framer-motion/client';
import { React, useState  } from 'react';
import styles from './SettingsMenu.module.css';
import {Link} from 'react-router-dom';

import {defaultNameRedPlayer, defaultNameYellowPlayer, redColor, yellowColor } from '../../utils/gameLogic.js';

function SettingsMenu({ game, players, actions, settings }) {

    if(settings.mode !== "versus" && settings.mode !== "solo") {
        throw new Error(`Mode de jeu invalide : ${settings.mode}`);
    }

    // les options pour le selecteur
    const options = [
        { value: "red", label: "Rouge" },
        { value: "yellow", label: "Jaune" },
        { value: "random", label: "Aléatoire" }
    ];

    const handleSwitchOption = (direction) => {
        const currentIndex = options.findIndex(opt => opt.value === settings.startingColor);
        
        let newIndex;
        if (direction === 'next') {
            // modulo permet de revenir a 0 quand on arrive à la fin
            newIndex = (currentIndex + 1) % options.length;
        } else {
            // formule pour revenir en arrière ou d'aller à la fin si on est a 0
            newIndex = (currentIndex - 1 + options.length) % options.length;
        }

        settings.setStartingColor(options[newIndex].value);
    };

    // recupere le label pour l'afficher
    let currentLabel 
    let i = 0
    // boucle partielle pour trouvé l'option
    while(i < options.length && options[i].value !== settings.startingColor) {
        i++
    }
    // si l'option a été trouver on l'affiche sinon on renvoie une erreur
    if (options[i].value === settings.startingColor) {
        currentLabel = options[i].label
    } else {
        throw new Error(`Le premier joueur qui joue a une couleur invalide : ${settings.startingColor}`)
    }

    const handlerResetWinBtn = () => {
        actions.resetWins()
        // si la premiere ligne est vide on fait en sorte de recommencer le jeu
        if(game.board[game.board.length-1].every(caseValue => caseValue === null)) {
            game.setIsGameInProgress(false)
        }
    }
    
    const handlerRestartGameBtn = () => {
        actions.restartGame()
        // si les wins sont = 0 on fait en sorte de recommencer le jeu
        if(players.red.wins === 0 && players.yellow.wins === 0) {
            game.setIsGameInProgress(false)
        }
    }

    return (
        <main className={[
            styles.settings_page,
            game.isSettingOpen ? styles.active : '', // si isSettingOpen on ajoute la classe active
            !game.isGameInProgress ? styles.active : '' // si le jeu n'a pas commencer on ajoute la classe active
        ].join(' ')}>
            <h1>SETTINGS</h1>

            <div className={styles.settings_form} >

                {settings.mode === "versus" ? (
                    <>
                        <div>
                            <label htmlFor="">Nom Joueur Rouge :</label>
                            <input 
                                type="text" 
                                placeholder="Joueur Rouge"
                                // ne met pas la valeur si c'est le nom par defaut
                                value={players.red.name === defaultNameRedPlayer ? "" : players.red.name}
                                onChange={(e) => players.red.setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="">Nom Joueur Jaune :</label>
                            <input 
                                type="text" 
                                placeholder="Joueur Jaune"
                                // ne met pas la valeur si c'est le nom par defaut
                                value={players.yellow.name === defaultNameYellowPlayer ? "" : players.yellow.name} 
                                onChange={(e) => players.yellow.setName(e.target.value)}
                            />
                        </div>
                    </>
                ) : (
                    <div>
                        <label htmlFor="">Nom Joueur :</label>
                        <input type="text" id="" />
                    </div>
                )}

                <div>
                    <label>Premier joueur :</label>
                    
                    <div className={styles.selector_box}>
                        {/* fleche Gauche */}
                        <button 
                            className={styles.selector_arrow} 
                            onClick={() => handleSwitchOption('prev')}
                        >
                            <img src="/icons/arrow_back.svg" alt="<" />
                        </button>

                        <p className={styles.selector_text}>
                            {currentLabel}
                        </p>
                        {/* fleche droite */}
                        <button 
                            className={styles.selector_arrow} 
                            onClick={() => handleSwitchOption('next')}
                        >
                            <img src="/icons/arrow_forward.svg" alt=">" />
                        </button>
                    </div>
                </div>

                {
                // verifie si le jeu est en cours ou si il a etait reset
                game.isGameInProgress && 
                (!game.board[game.board.length-1].every(caseValue => caseValue === null) ||
                (players.red.wins !== 0 || players.yellow.wins !== 0)) ? 
                (
                    // menu jeu en cours
                    <div className={styles.resume_game}>
                        <div>
                            <button onClick={() => handlerResetWinBtn()}>Réinitialiser les victoires</button>

                            <button onClick={() => handlerRestartGameBtn()}>Redémarrer le jeu</button>
                        </div>
                        <button onClick={game.onCloseSettings}>Continuer la partie</button>
                    </div>
                ) : (
                    // menu debut du jeu
                    <div className={styles.start_game}>
                        <button onClick={actions.startGame}>Commencer la partie</button>
                    </div>
                )}

                <Link to='/'><button>Retourner à l'accueil</button></Link>
            </div>

            <p className="credit_footer_tag">Conçu et réalisé par Galiano Enzo</p>
        </main>
    )
}

export default SettingsMenu