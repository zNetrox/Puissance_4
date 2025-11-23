import React from 'react';
import styles from './InformationCard.module.css';
import { redColor, yellowColor } from '../../utils/gameLogic.js';

function InformationCard(props) {

    let img

    if(props.colorCoin === redColor) {
        img = "red-coin.svg"
    } else if (props.colorCoin === yellowColor) {
        img = "yellow-coin.svg"
    } else {
        throw new Error(`Couleur de pièce invalide : ${props.colorCoin}`);
    }
    
    return (
        <div className={styles.card}>
            <div>
                <img src={`/coins/${img}`} alt="illu-coin" />
            </div>

            <div className={styles.infos}>
                <h3>{props.namePlayer}</h3>
                <p>{props.text}</p>
            </div>
        </div>
    )
}

export default InformationCard;