import { div, main} from 'framer-motion/client';
import { React, useState  } from 'react';
import styles from './SettingsMenu.module.css';
import {Link} from 'react-router-dom';



function SettingsMenu() {

    // false -> commencer une partie
    // true -> continuer une partie
    const [settingsState, setSettingsState] = useState(false);

    function handleSwitchSettingsState() {
        // animation a mettre

        if (!settingsState) {
            setSettingsState(true)
        } else {
            setSettingsState(false)
        }
    }

    return (
        <main className={[
            styles.settings_page,
            !settingsState ? styles.active : '' // si la partie a deja commencé on n'affiche pas le menu
        ].join(' ')}>
            <h1>SETTINGS</h1>

            <div className={styles.settings_form} >
                <div>
                    <label htmlFor="">Nom Joueur 1</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Nom Joueur 2</label>
                    <input type="text" />
                </div>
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

                {settingsState ? (
                    // si settingsState est true
                    <div className={styles.resume_game}>
                        <div>
                            <button>Réinitialiser les victoires</button>
                            <button>Redémarrer le jeu</button>
                        </div>
                        <button>Continué la partie</button>
                    </div>
                ) : (
                    // si settingsState est false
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