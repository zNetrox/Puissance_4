import React from 'react';
import {Link} from 'react-router-dom';
import styles from './GameSelectionCard.module.css';

function GameSelectionCard(props) {
  return (
    <Link to={props.link} className={styles.card}>

      <div>
        <img src={`/coins/${props.nameImg}`} alt="illu-game" />
      </div>

      <div className={styles.game_infos}>
        <div>
          <h2>{props.title}</h2>
          <p>{props.nbPlayer}</p>
        </div>
        <p>{props.description}</p>
      </div>

      {/* pour que le svg croix soit relatif à la carte*/}
      {/* verifie si il existe */}
      {props.strokeImg && (
        <img 
          className={styles.stroke_cross} 
          src={`/assets/${props.strokeImg}`} 
          alt="" 
        />
      )}
    </Link>

  );
}

export default GameSelectionCard;