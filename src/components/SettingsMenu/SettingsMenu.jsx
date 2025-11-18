import { div, main} from 'framer-motion/client';
import { React, useState  } from 'react';
import styles from './SettingsMenu.module.css';
import {Link} from 'react-router-dom';



function SettingsMenu(props) {

    if(props.mode !== "versus" && props.mode !== "solo") {
        throw new Error(`Mode de jeu invalide : ${props.mode}`);
    }

    const [isGameInProgress, setIsGameInProgress] = useState(false);

    function handleSwitchSettingsState() {
        // animation a mettre

        setIsGameInProgress(!isGameInProgress)
    }

    return (
        <main className={[
            styles.settings_page,
            !isGameInProgress ? styles.active : '' // si la partie a deja commencé on n'affiche pas le menu
        ].join(' ')}>
            <h1>SETTINGS</h1>

            <div className={styles.settings_form} >

                {props.mode === "versus" ? (
                    <>
                        <div>
                            <label htmlFor="">Nom Joueur Rouge :</label>
                            <input type="text" />
                        </div>
                        <div>
                            <label htmlFor="">Nom Joueur Jaune :</label>
                            <input type="text" />
                        </div>
                    </>
                ) : (
                    <div>
                        <label htmlFor="">Nom Joueur :</label>
                        <input type="text" />
                    </div>
                )}

                <div>
                    <label htmlFor="">Qui commence ?</label>
                    <input type="text" name="" id="" />
                </div>
                <div>
                    <label htmlFor="">Alterner la personne qui commence :</label>
                    <label className={styles.switch}>
                        <input type="checkbox"/>
                        <span className={[styles.slider, styles.round].join(' ')}></span>
                    </label>
                </div>

                {isGameInProgress ? (
                    // si isGameInProgress est true
                    <div className={styles.resume_game}>
                        <div>
                            <button>Réinitialiser les victoires</button>
                            <button>Redémarrer le jeu</button>
                        </div>
                        <button>Continué la partie</button>
                    </div>
                ) : (
                    // si isGameInProgress est false
                    <div className={styles.start_game}>
                        <button onClick={handleSwitchSettingsState} >Commencer la partie</button>
                    </div>
                )}

                <Link to='/'><button>Retourner à l'accueil</button></Link>
            </div>

            <p className="credit_footer_tag">Conçu et réalisé par Galiano Enzo</p>
        </main>
    )
}

export default SettingsMenu