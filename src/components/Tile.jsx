import React from 'react';
import {useMediaQuery, useTheme} from "@mui/material";
import {useSelector} from "react-redux";
import {CELL_GAP, CELL_SIZE} from "./Cell";

const Tile = ({tile}) => {
    const mode = useSelector((state) => state.mode);
    const {palette} = useTheme();
    const isNonMobile = useMediaQuery("(min-width:768px)");
    const {value, row, col, isNew, merged, removed} = tile;
    const degree = Math.log2(value);

    const className = merged ? "tile-merged" : isNew ? "tile-new" : undefined;

    return (
        // The outer element only slides (transform transition); the inner one plays
        // appear / merge animations, so the two transforms never conflict.
        <div className="tile" style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: `${CELL_SIZE}rem`,
            height: `${CELL_SIZE}rem`,
            transform: `translate(${col * (CELL_SIZE + CELL_GAP)}rem, ${row * (CELL_SIZE + CELL_GAP)}rem)`,
            zIndex: merged || isNew ? 3 : removed ? 1 : 2,
        }}>
            <div className={className} style={{
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: palette[mode][degree],
                fontSize: `${((isNonMobile ? 36 : 26) - Math.ceil(degree / 2)) / (isNonMobile ? 14 : 10)}rem`,
                color: (value > 4 ? "white" : "black"),
                borderRadius: "0.7rem",
            }}>
                {value}
            </div>
        </div>
    );
};

export default Tile;
