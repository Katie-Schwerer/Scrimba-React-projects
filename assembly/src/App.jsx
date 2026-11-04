import React from "react";
import './App.css'
import { languages } from "./languages";

function App() {
  const currentWord = "React";
  const wordArray = currentWord.toUpperCase().split('');
  const [guess, setGuess] = React.useState([]);

  let wrongGuessCount = guess.filter(letter => !wordArray.includes(letter)).length
  console.log(wrongGuessCount);
  const alphabet = "abcdefghijklmnopqrstuvwxyz".toUpperCase().split('');

  function handleGuess(letter) {
    setGuess(prevState => 
      prevState.includes(letter) ? prevState : [...prevState, letter]
    )
  }

  return (
    <>
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
      </header>
      <div className="status">
        <h2>You win!</h2>
        <p>Well done! 🎉</p>
      </div>
      <section className="language-section">
        {languages.map((language, item) => {
          let lost = wrongGuessCount > item;
          return <div key={item} className={`language ${lost ? "lost" : ""}`} style={{ backgroundColor: language.backgroundColor, color: language.color}}>
            {language.name}
          </div>
        })}
      </section>
      <section className="word-section">
        {wordArray.map((letter, index) => (
          <div key={index} className={`letter`}>{guess.includes(letter) ? letter : ""}</div>
        ))}
      </section>
      <section className="keyboard-section">
        {alphabet.map((letter) => (
          <button key={letter} className={`key ${wordArray.includes(letter) && guess.includes(letter) ? 'correct': !wordArray.includes(letter) && guess.includes(letter) ? 'incorrect' : ''}`} onClick={() => handleGuess(letter)}>
            {letter}
          </button>
        ))}
      </section>
      <button className="new-game">New Game</button>
    </>
  )
}

export default App
