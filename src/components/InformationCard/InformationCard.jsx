import React from 'react';
import styles from './InformationCard.module.css';

function InformationCard(props) {

    let img

    if(props.colorCoin === "red") {
        img = "red-coin.svg"
    } else if (props.colorCoin === "yellow") {
        img = "yellow-coin.svg"
    } else {
        throw new Error(`La couleur de la pièce n'est pas bonne : ${props.colorCoin}`);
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