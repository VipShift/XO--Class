// actions.js
export const MAKE_MOVE = 'MAKE_MOVE';
export const JUMP_TO = 'JUMP_TO';

export const makeMove = (i) => (dispatch, getState) => {
  const { history, stepNumber, xIsNext } = getState().game;
  const current = history[stepNumber];
  const squares = current.squares.slice();
  if (calculateWinner(squares) || squares[i]) return;
  squares[i] = xIsNext ? 'X' : 'O';
  dispatch({
    type: MAKE_MOVE,
    payload: { squares, stepNumber: stepNumber + 1, xIsNext: !xIsNext },
  });
};

export const jumpTo = (step) => ({
  type: JUMP_TO,
  payload: step, // <-- число, не объект
});

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
