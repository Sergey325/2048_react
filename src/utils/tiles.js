import {nanoid} from "@reduxjs/toolkit";

export const SIZE = 4;

export const createTile = (value, row, col, extra = {}) => ({
    id: nanoid(),
    value,
    row,
    col,
    isNew: false,
    merged: false,
    removed: false,
    ...extra,
});

export const activeTiles = (tiles) => tiles.filter((t) => !t.removed);

// Creates a new tile (2 with 90%, 4 with 10%) in a random empty cell.
// Returns null when the board is full.
export const spawnTile = (tiles, random = Math.random) => {
    const occupied = new Set(activeTiles(tiles).map((t) => t.row * SIZE + t.col));
    const empty = [];
    for (let i = 0; i < SIZE * SIZE; i++) {
        if (!occupied.has(i)) empty.push(i);
    }
    if (!empty.length) return null;

    const cell = empty[Math.floor(random() * empty.length)];
    return createTile(random() < 0.1 ? 4 : 2, Math.floor(cell / SIZE), cell % SIZE, {isNew: true});
};

export const initialTiles = () => {
    const tiles = [];
    for (let i = 0; i < 2; i++) tiles.push(spawnTile(tiles));
    return tiles;
};

// Drops tiles that were only kept for the merge animation and clears animation flags.
export const settleTiles = (tiles) =>
    activeTiles(tiles).map((t) => ({...t, isNew: false, merged: false}));
