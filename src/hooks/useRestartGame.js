import {useDispatch} from "react-redux";
import {newGame} from "../state";

export default function useRestartGame() {
    const dispatch = useDispatch();

    return () => dispatch(newGame());
};
