 import Button from './Button';
import Card from './Card';
import './components/card.css';
import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (    
    <>
   <Button handleClick={handleClick} text="cleck me"> {count}</Button>
   <Card title="super hero" name="Hero"> 
    <h1>I am Ravi</h1><h1>{count}</h1></Card>
    <Card />
  </>
  );
}

export default App;
