import React, {useState, useEffect } from 'react'; // 1.  Ferramentas importadas
import './App.css';

function App() {
  return (
    <div className="kit-cat-clock">
      <div className="head">
        <div className="ears">
          <div className="ear left"></div>
          <div className="ear right"></div>
        </div>
        <div className="eyes">
          <div className="eye left">
            <div className="pupil"></div>
          </div>
          <div className="eye right">
            <div className="pupil"></div>
          </div>
        </div>
        <div className="nose"></div>
        {/* O sorriso agora é um container para os bigodes */}
        <div className="mouth-container">
            <div className="mouth"></div>
        </div>
      </div>
      <div className="body">
        <div className="bowtie"></div>
        
        {/* Mãos do Gato */}
        <div className="cat-hand left-hand"></div>
        <div className="cat-hand right-hand"></div>

        <div className="clock-face">
          {/* Números do Relógio */}
          <div className="number twelve">12</div>
          <div className="number three">3</div>
          <div className="number six">6</div>
          <div className="number nine">9</div>
          
          {/* Ponteiros */}
          <div className="hand hour-hand"></div>
          <div className="hand minute-hand"></div>
          <div className="hand second-hand"></div>
          <div className="center-dot"></div>
        </div>
        
        {/* Patas do Gato */}
        <div className="paws">
            <div className="paw"></div>
            <div className="paw"></div>
            <div className="paw"></div>
            <div className="paw"></div>
        </div>
      </div>
    </div>
  );
}

export default App;