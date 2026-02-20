import { useState } from 'react'
import './App.css'

// Word data with emojis for flashcards
const words = [
  { word: 'CAT', emoji: '🐱' },
  { word: 'DOG', emoji: '🐕' },
  { word: 'SUN', emoji: '☀️' },
  { word: 'STAR', emoji: '⭐' },
  { word: 'FISH', emoji: '🐟' },
  { word: 'BIRD', emoji: '🐦' },
  { word: 'TREE', emoji: '🌳' },
  { word: 'BOOK', emoji: '📚' },
  { word: 'BALL', emoji: '⚽' },
  { word: 'CAKE', emoji: '🎂' },
  { word: 'CAR', emoji: '🚗' },
  { word: 'HAT', emoji: '🎩' },
]

// Sentences for reading practice
const sentences = [
  "The cat sits on the mat.",
  "I see a big red ball.",
  "The sun is hot today.",
  "My dog can run fast.",
  "I like to read books.",
]

// Letter game data
const letterGameData = [
  { question: "What letter does '🍎' Apple start with?", answer: 'A', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🍌' Banana start with?", answer: 'B', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🐱' Cat start with?", answer: 'C', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🐕' Dog start with?", answer: 'D', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🥚' Egg start with?", answer: 'E', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🐸' Frog start with?", answer: 'F', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🍇' Grape start with?", answer: 'G', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
  { question: "What letter does '🏠' House start with?", answer: 'H', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] },
]

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'flashcards' | 'letters' | 'sentences'>('home')
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0)
  const [letterGameIndex, setLetterGameIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)

  // Text-to-speech function
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1.2
      window.speechSynthesis.speak(utterance)
    }
  }

  // Flashcard component
  const Flashcards = () => {
    const currentWord = words[currentWordIndex]
    
    return (
      <div className="game-container flashcard">
        <div className="emoji-display bounce">{currentWord.emoji}</div>
        <div className="word-display">{currentWord.word}</div>
        <div className="controls">
          <button className="read-btn" onClick={() => speak(currentWord.word)}>
            🔊 Read Word
          </button>
          <button 
            className="read-btn next-btn" 
            onClick={() => setCurrentWordIndex((prev) => (prev + 1) % words.length)}
          >
            ➡️ Next
          </button>
        </div>
        <div className="progress">Card {currentWordIndex + 1} of {words.length}</div>
      </div>
    )
  }

  // Letter Game component
  const LetterGame = () => {
    const currentGame = letterGameData[letterGameIndex]
    
    const handleLetterClick = (letter: string) => {
      if (feedback) return
      
      if (letter === currentGame.answer) {
        setFeedback('correct')
        setScore(score + 1)
        speak(`Correct! ${currentGame.answer} is the right answer!`)
        setTimeout(() => {
          setFeedback(null)
          setLetterGameIndex((prev) => (prev + 1) % letterGameData.length)
        }, 1500)
      } else {
        setFeedback('wrong')
        speak(`Try again!`)
        setTimeout(() => setFeedback(null), 1000)
      }
    }

    return (
      <div className="game-container letter-game">
        <div className="question">{currentGame.question}</div>
        <div className="letter-options">
          {currentGame.options.map((letter) => (
            <button
              key={letter}
              className={`letter-btn ${
                feedback === 'correct' && letter === currentGame.answer 
                  ? 'correct' 
                  : feedback === 'wrong' && letter !== currentGame.answer 
                    ? 'wrong' 
                    : ''
              }`}
              onClick={() => handleLetterClick(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
        <div className="score">Score: {score} ⭐</div>
      </div>
    )
  }

  // Sentence Reader component
  const SentenceReader = () => {
    const currentSentence = sentences[currentSentenceIndex]
    const sentenceWords = currentSentence.split(' ')
    
    return (
      <div className="game-container">
        <div className="sentence-display">
          {sentenceWords.map((word, idx) => (
            <span 
              key={idx} 
              onClick={() => speak(word.replace(/[^a-zA-Z]/g, ''))}
            >
              {word}{' '}
            </span>
          ))}
        </div>
        <div className="controls">
          <button className="read-btn" onClick={() => speak(currentSentence)}>
            🔊 Read Sentence
          </button>
          <button 
            className="read-btn next-btn" 
            onClick={() => setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length)}
          >
            ➡️ Next Sentence
          </button>
        </div>
        <div className="progress">Sentence {currentSentenceIndex + 1} of {sentences.length}</div>
      </div>
    )
  }

  // Home component
  const Home = () => (
    <div className="game-container home">
      <h2>📚 Welcome to Reading Fun! 🎉</h2>
      <p>Learn to read with games, flashcards, and stories!</p>
      <button className="start-btn" onClick={() => setCurrentView('flashcards')}>
        🚀 Start Learning!
      </button>
    </div>
  )

  return (
    <div className="app">
      <header>
        <h1>📖 Reading Kids 📖</h1>
      </header>
      
      {currentView !== 'home' && (
        <nav>
          <button 
            className={currentView === 'flashcards' ? 'active' : ''}
            onClick={() => setCurrentView('flashcards')}
          >
            🎴 Flashcards
          </button>
          <button 
            className={currentView === 'letters' ? 'active' : ''}
            onClick={() => setCurrentView('letters')}
          >
            🔤 Letters
          </button>
          <button 
            className={currentView === 'sentences' ? 'active' : ''}
            onClick={() => setCurrentView('sentences')}
          >
            📖 Sentences
          </button>
        </nav>
      )}

      {currentView === 'home' && <Home />}
      {currentView === 'flashcards' && <Flashcards />}
      {currentView === 'letters' && <LetterGame />}
      {currentView === 'sentences' && <SentenceReader />}
    </div>
  )
}

export default App
