import React from 'react';

export const CELL_SIZE = 7.15; // rem
export const CELL_GAP = 0.35; // rem

// Empty background cell of the grid. Tiles are rendered separately on top of it.
const Cell = () => (
    <div style={{
        width: `${CELL_SIZE}rem`,
        height: `${CELL_SIZE}rem`,
        backgroundColor: "rgba(255,255,255,0.06)",
        borderRadius: "0.7rem",
    }}/>
);

export default Cell;
