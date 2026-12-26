import {canMove} from "./movement";

export const checkGameOver = (tiles) => !canMove(tiles);
