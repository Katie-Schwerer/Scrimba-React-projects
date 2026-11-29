import React from "react";
import './App.css'
import { languages } from "./languages";
import { getFarewellText, getRandomWord } from "./utils";
import Confetti from "react-confetti"

function App() {
  //const currentWord = "React";
  const [currentWord, setCurrentWord] = React.useState(getRandomWord)
  const wordArray = currentWord.toUpperCase().split('');
  const [guess, setGuess] = React.useState([]);

  let wrongGuessCount = guess.filter(letter => !wordArray.includes(letter)).length
  const alphabet = "abcdefghijklmnopqrstuvwxyz".toUpperCase().split('');
  const lastGuessedLetter = guess[guess.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !wordArray.includes(lastGuessedLetter)

  const isGameLose = wrongGuessCount === languages.length - 1;
  const isGameWon = wordArray.every(letter => guess.includes(letter))
  const isGameOver = isGameLose || isGameWon;

  function handleGuess(letter) {
    setGuess(prevState =>
      prevState.includes(letter) ? prevState : [...prevState, letter]
    )
  }

  function resetTheGame() {
    setCurrentWord(getRandomWord);
    setGuess([])
  }

  return (
    <>
      {isGameWon && <Confetti />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
      </header>
      <section aria-live="polite" role="status">
        {isGameLose ? <div className="status lose">
          <h2>Game Over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </div> : isGameWon ? <div className="status">
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </div> : isLastGuessIncorrect && wrongGuessCount > 0 && !isGameOver ? <div className="status farewell">
          {getFarewellText(languages[wrongGuessCount - 1].name)}
        </div> : ""}
      </section>
      <section className="language-section">
        {languages.map((language, item) => {
          let lost = wrongGuessCount > item;
          return <div key={item} className={`language ${lost ? "lost" : ""}`} style={{ backgroundColor: language.backgroundColor, color: language.color }}>
            {language.name}
          </div>
        })}
      </section>
      <section className="word-section">
        {wordArray.map((letter, index) => {
          const reveal = isGameLose || guess.includes(letter);

          return <div key={index} className={`letter ${isGameLose && !guess.includes(letter) && "missed"}`}>{reveal ? letter : ""}</div>
})}
      </section>
      <section className="sr-only" aria-live="polite" role="status">
        <p>{wordArray.includes(lastGuessedLetter) ? "Correct guess!" : "Incorrect guess!"}</p>
        <p>Current Word: {wordArray.map(letter => (guess.includes(letter) ? letter + "." : "blank.")).join(" ")}</p>
      </section>
      <section className="keyboard-section">
        {alphabet.map((letter) => (
          <button key={letter}
            className={`key ${wordArray.includes(letter) && guess.includes(letter) ? 'correct' : !wordArray.includes(letter) && guess.includes(letter) ? 'incorrect' : ''}`}
            onClick={() => handleGuess(letter)}
            disabled={isGameOver}
            aria-disabled={guess.includes(letter) || isGameOver}
            aria-label={`Letter ${letter}`}>
            {letter}
          </button>
        ))}
      </section>
      {isGameOver && <button className="new-game" onClick={resetTheGame}>New Game</button>}
    </>
  )
}

export default App
