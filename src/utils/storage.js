export function getGameState(mode) {
    const key = `${mode}_state`;
    const storedData = localStorage.getItem(key);
    
    if (storedData) {
        return JSON.parse(storedData);
    }
    
    // si aucune partie sauvegardée, on retourne null
    return null;
}

export function setGameState(mode, state) {
    const key = `${mode}_state`;
    localStorage.setItem(key, JSON.stringify(state));
}

export function clearGameState(mode) {
    const key = `${mode}_state`;
    localStorage.removeItem(key);
}