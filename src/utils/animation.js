import { redColor, yellowColor } from '../utils/gameLogic.js';

/**
 * wait avec les promesses
 * @param {number} duration durée d'attente en ms
 */
export function wait(duration) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        resolve(duration)
    }, duration)
 })
}

export function animFallingCoin(coinColor ,rowIndex, colIndex) {
    const coin = document.querySelector(".coin")
    
    if (coin === null) return

    const coinWidth = coin.offsetWidth

    // responsive pour recuperer la taille de la piece
    void coin.offsetWidth;

    // supprime l'animation pour deplacer la piece en haut
    coin.style.transition = "none"
    coin.style.transform = `translate(calc(${coinWidth}px * ${colIndex}), calc(${coinWidth}px * -1.5))`
    
    // selecteur de la piece
    if(coinColor === redColor) {
        coin.style.backgroundImage = "url(/public/coins/red-coin.svg)"
    } else if(coinColor === yellowColor) {
        coin.style.backgroundImage = "url(/public/coins/yellow-coin.svg)"
    } else {
        throw new Error(`La couleur de la piece n'est pas valide : ${coinColor}`);
    }

    // envoie la piece un fois que les autre transition on été faite (c'est pas tres beau mais ça marche)
    setTimeout(() => {
        coin.style.transition = "transform 0.4s ease-in"
        coin.style.transform = `translate(calc(${coinWidth}px * ${colIndex}), calc(${coinWidth}px * ${rowIndex}))`
    }, 10);
}

export function resetColorCoin() {
    const coin = document.querySelector(".coin")
    if (coin === null) return
    coin.style.backgroundImage = ""
}