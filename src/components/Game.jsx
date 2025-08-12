import React, { Component } from 'react';
import { connect } from 'react-redux';
import Board from './Board';
import { makeMove, jumpTo } from '../actions';

class Game extends Component {
  calculateWinner(squares) {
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
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  }

  handleClick(i) {
    this.props.makeMove(i);
  }

  jumpTo(step) {
    this.props.jumpTo(step);
  }

  render() {
    const { history = [], stepNumber = 0, xIsNext } = this.props;
    const current = history[stepNumber] || { squares: Array(9).fill(null) };

    const winner = this.calculateWinner(current.squares);

    const moves = history.map((step, move) => {
      const desc = move ? `Перейти к ходу #${move}` : 'К началу игры';
      return (
        <li key={move}>
          <button
            className="text-blue-600 hover:underline"
            onClick={() => this.jumpTo(move)}
          >
            {desc}
          </button>
        </li>
      );
    });

    let status;
    if (winner) {
      status = `Победитель: ${winner}`;
    } else if (stepNumber === 9) {
      status = 'Ничья';
    } else {
      status = `Следующий ход: ${xIsNext ? 'X' : 'O'}`;
    }

    return (
      <div className="flex flex-col items-center p-6">
        <div className="mb-4 text-xl font-semibold">{status}</div>
        <Board squares={current.squares} onClick={(i) => this.handleClick(i)} />
        <ol className="mt-4 list-decimal">{moves}</ol>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  history: state.game.history,
  stepNumber: state.game.stepNumber,
  xIsNext: state.game.xIsNext,
});

export default connect(mapStateToProps, { makeMove, jumpTo })(Game);
