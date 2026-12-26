import {activeTiles, createTile, SIZE} from "./tiles";

export const DIRECTIONS = ["left", "right", "up", "down"];

// Coordinates of the k-th cell of a line, counting from the wall the tiles move towards.
const cellAt = (direction, line, k) => {
    switch (direction) {
        case "left":
            return [line, k];
        case "right":
            return [line, SIZE - 1 - k];
        case "up":
            return [k, line];
        case "down":
            return [SIZE - 1 - k, line];
        default:
            throw new Error(`Unknown direction: ${direction}`);
    }
};

/**
 * Pure move. Returns:
 *  - tiles: new tile list. Tiles that merge are kept with `removed: true` at the merge
 *    position (so they can slide there) and a new tile with `merged: true` is added.
 *  - points: score gained
 *  - moved: whether anything changed (if not, `tiles` is the unchanged input)
 */
export const move = (tiles, direction) => {
    const current = activeTiles(tiles);
    const grid = Array.from({length: SIZE}, () => Array(SIZE).fill(null));
    current.forEach((t) => {
        grid[t.row][t.col] = t;
    });

    const result = [];
    let points = 0;
    let moved = false;

    for (let line = 0; line < SIZE; line++) {
        const lineTiles = [];
        for (let k = 0; k < SIZE; k++) {
            const [r, c] = cellAt(direction, line, k);
            if (grid[r][c]) lineTiles.push(grid[r][c]);
        }

        let target = 0;
        let last = null; // last placed tile that can still be merged into
        for (const tile of lineTiles) {
            if (last && last.value === tile.value) {
                // `last` is already at the cell we merge into
                const {row, col} = last;
                const value = tile.value * 2;
                points += value;
                moved = true;

                result.splice(result.indexOf(last), 1);
                result.push({...last, isNew: false, merged: false, removed: true});
                result.push({...tile, row, col, isNew: false, merged: false, removed: true});
                result.push(createTile(value, row, col, {merged: true}));
                last = null;
            } else {
                const [row, col] = cellAt(direction, line, target++);
                if (row !== tile.row || col !== tile.col) moved = true;
                // Keep isNew / merged: clearing them mid-animation would cut it short.
                last = {...tile, row, col};
                result.push(last);
            }
        }
    }

    if (!moved) return {tiles, points: 0, moved: false};
    return {tiles: result, points, moved: true};
};

export const canMove = (tiles) => DIRECTIONS.some((d) => move(tiles, d).moved);
