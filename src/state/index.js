import {createSlice} from "@reduxjs/toolkit";
import {initialTiles, settleTiles} from "../utils/tiles";


const saveToLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
}

const loadFromLocalStorage = () => {
    try {
        const serialisedState = localStorage.getItem("gameSlice");
        if (serialisedState === null) return undefined;
        const state = JSON.parse(serialisedState);
        // Saves from the old matrix-based format are not supported: start fresh.
        if (!Array.isArray(state.tiles) || !Array.isArray(state.prevTiles)) return undefined;
        return {...state, tiles: settleTiles(state.tiles), prevTiles: settleTiles(state.prevTiles)};
    } catch (e) {
        console.warn(e);
        return undefined;
    }
}

const initialState = {
    mode: "purple",
    score: 0,
    prevScore: 0,
    highScore: 0,
    isGameOver: false,
    tiles: [],
    prevTiles: [],
};

export const gameSlice = createSlice({
    name: "game",
    initialState: loadFromLocalStorage() || initialState,
    reducers: {
        setMode: (state, action) => {
            state.mode = action.payload.mode;
            saveToLocalStorage("gameSlice", state)
        },
        setIsGameOver: (state, action) => {
            state.isGameOver = action.payload.isGameOver;
        },
        // Removes tiles that were only kept around for the merge animation.
        pruneTiles: (state) => {
            state.tiles = state.tiles.filter((t) => !t.removed);
        },
        updateGameContext: (state, action) => {
            state.prevTiles = settleTiles(state.tiles);
            state.tiles = action.payload.tiles;

            state.prevScore = state.score
            state.score = action.payload.score;
            if (state.score > state.highScore) state.highScore = state.score

            state.isGameOver = action.payload.isGameOver;

            saveToLocalStorage("gameSlice", state)
        },
        newGame: {
            reducer: (state, action) => {
                gameSlice.caseReducers.updateGameContext(state, {
                    payload: {score: 0, tiles: action.payload.tiles, isGameOver: false},
                });
            },
            prepare: () => ({payload: {tiles: initialTiles()}}),
        },
    },
});

export const {setMode, setIsGameOver, pruneTiles, updateGameContext, newGame} = gameSlice.actions;
export default gameSlice.reducer;
