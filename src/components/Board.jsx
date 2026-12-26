import React, {useEffect, useMemo, useRef} from 'react';
import {Box, useTheme} from "@mui/material";
import FlexCenter from "./FlexCenter";
import Cell, {CELL_GAP, CELL_SIZE} from "./Cell";
import Tile from "./Tile";
import {checkGameOver} from "../utils/isGameOver";
import {move} from "../utils/movement";
import {spawnTile} from "../utils/tiles";
import {useEvent} from "../hooks/useEvent";
import {shallowEqual, useDispatch, useSelector} from "react-redux";
import {newGame, pruneTiles, updateGameContext} from "../state"
import {useSwipeable} from "react-swipeable";
import {handleKeyPress, onSwipedHandler} from "../utils/helpers";

const SLIDE_MS = 100;
const BOARD_SIZE = 4 * CELL_SIZE + 3 * CELL_GAP; // rem


const Board = () => {
    const {tiles, score, isGameOver} = useSelector((state) => state, shallowEqual);
    const {palette} = useTheme()
    const dispatch = useDispatch()

    // Start a fresh game when there is nothing to continue.
    useEffect(() => {
        if (!tiles.length) dispatch(newGame());
    }, []);

    // Drop tiles that were only kept for the merge animation once they have arrived.
    const hasRemoved = tiles.some((t) => t.removed);
    useEffect(() => {
        if (!hasRemoved) return;
        const timer = setTimeout(() => dispatch(pruneTiles()), SLIDE_MS + 50);
        return () => clearTimeout(timer);
    }, [hasRemoved, tiles]);

    // Ignore input until the previous slide has finished, otherwise merging tiles
    // would be dropped from the board while still on their way.
    const lastMoveAt = useRef(0);

    const handleMove = (direction) => {
        if (performance.now() - lastMoveAt.current < SLIDE_MS) return;
        const result = move(tiles, direction);
        if (!result.moved) return;
        lastMoveAt.current = performance.now();

        const spawned = spawnTile(result.tiles);
        const newTiles = spawned ? [...result.tiles, spawned] : result.tiles;
        dispatch(updateGameContext({
            score: score + result.points,
            tiles: newTiles,
            isGameOver: checkGameOver(newTiles),
        }));
    }

    // Keep DOM order stable. If React reorders keyed nodes it re-inserts them, and a
    // re-inserted element restarts its CSS animation, so untouched tiles would replay
    // their appear / merge animation.
    const sortedTiles = useMemo(
        () => [...tiles].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
        [tiles]
    );

    const handlerSwipe = useSwipeable({
        preventScrollOnSwipe: false,
        trackMouse: true, // allow dragging with the mouse like a swipe
        onSwiped: (swipeEventData) => onSwipedHandler(swipeEventData, isGameOver, handleMove),
    });

    useEvent("keyup", (e) => handleKeyPress(e, isGameOver, handleMove));

    return (
        <FlexCenter
            backgroundColor={palette.main["gray400"]}
            p={`${CELL_GAP}rem`}
            {...handlerSwipe}
        >
            <Box position="relative" width={`${BOARD_SIZE}rem`} height={`${BOARD_SIZE}rem`}>
                <Box display="grid"
                     gridTemplateColumns={`repeat(4, ${CELL_SIZE}rem)`}
                     gap={`${CELL_GAP}rem`}>
                    {Array.from({length: 16}, (_, i) => <Cell key={i}/>)}
                </Box>
                {sortedTiles.map((tile) => <Tile tile={tile} key={tile.id}/>)}
            </Box>
        </FlexCenter>
    );
};

export default Board;
