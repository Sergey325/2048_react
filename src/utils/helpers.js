// `code` is the physical key, so WASD also works on a non-Latin layout.
const KEY_DIRECTIONS = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    KeyW: "up",
    KeyS: "down",
    KeyA: "left",
    KeyD: "right",
};

export const handleKeyPress = (e, isGameOver, onMove) => {
    const direction = KEY_DIRECTIONS[e.code];
    if (e.type === "keyup" && !isGameOver && direction) onMove(direction);
};

export const onSwipedHandler = (swipeEventData, isGameOver, onMove) => {
    if (!isGameOver) onMove(swipeEventData.dir.toLowerCase());
};
