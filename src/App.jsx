import React from 'react';
import './App.css';
import Subtitle from './Subtitle';
import Title from "./Title";

function App() {
  return (
    <div className="App">
      <Title />
       <Subtitle text="Meu Subtítulo" />
    </div>
  );
}

export default App;