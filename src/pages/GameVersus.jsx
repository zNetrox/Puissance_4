import React from 'react';
import SettingsMenu from '../components/SettingsMenu/SettingsMenu.jsx'
import InformationCard from '../components/InformationCard/InformationCard.jsx'

function Game() {
    let colorCurrentPlayerTurn = "red"
    let nameCurrentPlayerTurn = "Player 1"
    let namePlayer1="Player 1"
    let namePlayer2="Player 2"
    let nbWinPlayer1= 0
    let nbWinPlayer2= 5

    function winText(nbWin) {
        if(nbWin >= 2) {
            return `${nbWin} Victoires`
        }
        return `${nbWin} Victoire`
    }
    
    
    return (
        <div>
            <SettingsMenu />
            <InformationCard 
                colorCoin="red"
                namePlayer={namePlayer1}
                text={winText(nbWinPlayer1)}
            />
            <InformationCard 
                colorCoin="yellow"
                namePlayer={namePlayer2}
                text={winText(nbWinPlayer2)}
            />




            <InformationCard 
                colorCoin={colorCurrentPlayerTurn}
                namePlayer={nameCurrentPlayerTurn}
                text="C'est ton tour !"
            />
        </div>
    );
}

export default Game