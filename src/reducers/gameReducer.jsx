// reducer.js
import { MAKE_MOVE, JUMP_TO } from '../actions';

const initialState = {
  history: [{ squares: Array(9).fill(null) }],
  stepNumber: 0,
  xIsNext: true,
};

export default function gameReducer(state = initialState, action) {
  switch (action.type) {
    case MAKE_MOVE:
      return {
        ...state,
        history: state.history
          .slice(0, state.stepNumber + 1)
          .concat([{ squares: action.payload.squares }]),
        stepNumber: action.payload.stepNumber,
        xIsNext: action.payload.xIsNext,
      };
    case JUMP_TO:
      return {
        ...state,
        stepNumber: action.payload, // <-- ожидается число
        xIsNext: action.payload % 2 === 0,
      };
    default:
      return state;
  }
}
