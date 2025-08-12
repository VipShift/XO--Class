import React, { Component } from 'react';
import Game from './components/Game';

class App extends Component {
  render() {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <Game />
      </div>
    );
  }
}

export default App;
