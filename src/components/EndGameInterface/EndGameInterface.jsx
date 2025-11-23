import { div, main} from 'framer-motion/client';
import { React, useState  } from 'react';
import styles from './EndGameInterface.module.css';

function EndGameInterface({ restart, winnerName, interfaceName}) {

    if(interfaceName !== "draw" && interfaceName !== "win") {
        throw new Error(`L'interface invalide : ${interfaceName}`);
    }

    return (
        <main className={styles.interface_container}>
            <div className={styles.interface}>
                {interfaceName === "win" ? (
                    <div>
                        <h2>Bravo !</h2>
                        <p>{winnerName} a gagné la partie !</p>
                    </div>
                ) : (
                    <div>
                        <h2>Dommage...</h2>
                        <p>Personne n'a gagné la partie !</p>
                    </div>
                )}
                <div>
                    <button onClick={restart} >Recommencer</button>
                </div>
            </div>
        </main>
    )
}

export default EndGameInterface