import React, { Component } from 'react';

class Square extends Component {
  render() {
    return (
      <button
        className="w-16 h-16 border border-gray-400 flex items-center justify-center text-2xl font-bold hover:bg-gray-200"
        onClick={this.props.onClick}
      >
        {this.props.value}
      </button>
    );
  }
}

export default Square;
