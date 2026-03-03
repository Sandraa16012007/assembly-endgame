import React from 'react';
import { languages } from './languages';
import { clsx } from 'clsx';
import { getRandomWord } from './utils';
import Confetti from 'react-confetti';

export default function App() {

    const [currentWord, setCurrentWord] = React.useState(() => getRandomWord());
    const letters = currentWord.toUpperCase().split("");
    const [guessedLetters, setGuessedLetters] = React.useState([]);

    const incorrectGuessCount = guessedLetters.filter(letter => !letters.includes(letter)).length;
    const isGameLost = incorrectGuessCount >= languages.length - 1;
    const isGameWon = letters.every(letter => guessedLetters.includes(letter));
    const isGameOver = isGameLost || isGameWon;

    const keyboardLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = isGuessed && letters.includes(letter)
        const isIncorrect = isGuessed && !letters.includes(letter)

        return (
            <button
                disabled={isGameOver}
                key={letter}
                className={clsx(
                    "letter-button",
                    isCorrect && "correct",
                    isIncorrect && "incorrect"
                )}
                onClick={() =>
                    setGuessedLetters(prev =>
                        prev.includes(letter) ? prev : [...prev, letter]
                    )
                }
            >{letter}</button>
        )
    })

    function renderGameStatus() {
        if (isGameWon) {
            return (
                <section className="game-status won">
                    <h2>You Win!</h2>
                    <p>Congratulations! You've successfully guessed the word <b>{currentWord}</b></p>
                </section>
            )
        } else if (isGameLost) {
            return (
                <section className="game-status lost">
                    <h2>You Lose!</h2>
                    <p>Game Over! Better start learning Assembly</p>
                </section>
            )
        } else {
            if (incorrectGuessCount === 2) {
                return (
                    <section className="game-status message">
                        <h2>Farewell! HTML and CSS</h2>
                        <p>You will be missed</p>
                    </section>
                )
            }
            else if (incorrectGuessCount === 4) {
                return (
                    <section className="game-status message">
                        <h2>React is gone</h2>
                        <p>You messed up big time...</p>
                    </section>
                )
            }
            else if (incorrectGuessCount === 6) {
                return (
                    <section className="game-status message">
                        <h2>NodeJS has left us</h2>
                        <p>It's been a long journey...</p>
                    </section>
                )
            }
            else {
                return (
                    <section className="game-status default"></section>
                )
            }
        }
    }

    function startNewGame() {
        setCurrentWord(getRandomWord());
        setGuessedLetters([]);
    }

    function displayWord() {
        return letters.map((letter, index) => {
            const wasGuessed = guessedLetters.includes(letter)
            const shouldReveal = isGameOver || wasGuessed
            const isMissed = isGameLost && !wasGuessed

            return (
                <span
                    key={index}
                    className={clsx(
                        "guess-letter",
                        isMissed && "missed"
                    )}
                >
                    {shouldReveal ? letter : ""}
                </span>
            )
        })
    }

    return (
        <main>

            {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}

            <header>
                <h1>Assembly Endgame</h1>
                <p>Guess the word in 8 attempts to keep the programming world safe from assembly language.</p>
            </header>

            <section>
                {renderGameStatus()}
            </section>

            <section className="language-list">
                <h2>Languages Left</h2>
                <div className='language-list-container'>
                    {languages.map((language, index) =>
                    (<span className={incorrectGuessCount < index + 1 ? 'language-list-item' : 'language-list-item lost'}
                        key={language.name}
                        style={{ backgroundColor: language.backgroundColor, color: language.color }}>
                        {language.name} </span>))}
                </div>
            </section>

            <section className="guess-grid">
                {displayWord()}
            </section>

            <section className="keyboard">
                {keyboardLetters}
            </section>

            {isGameOver && <button className="new-game-button" onClick={startNewGame}>New Game</button>}

        </main >
    );
}