'use client'

import { useState } from 'react'
import { quizQuestions } from '../data/securityContent'

interface QuizProps {
  category?: string
}

export default function Quiz({ category }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({})
  const [showResults, setShowResults] = useState(false)
  const [showExplanation, setShowExplanation] = useState<{ [key: number]: boolean }>({})

  const questions = category 
    ? quizQuestions.filter(q => q.category === category)
    : quizQuestions

  const currentQuestion = questions[currentQuestionIndex]

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const handleShowExplanation = (questionId: number) => {
    setShowExplanation({
      ...showExplanation,
      [questionId]: !showExplanation[questionId]
    })
  }

  const handleReset = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setShowResults(false)
    setShowExplanation({})
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++
      }
    })
    return correct
  }

  if (showResults) {
    const score = calculateScore()
    const percentage = Math.round((score / questions.length) * 100)

    return (
      <div className="quiz-container">
        <div className="score-display">
          <h3>テスト結果</h3>
          <p>{questions.length}問中 {score}問正解</p>
          <p>正答率: {percentage}%</p>
          <button className="reset-button" onClick={handleReset}>
            もう一度挑戦する
          </button>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>解答と解説</h3>
          {questions.map((q, index) => {
            const userAnswer = selectedAnswers[q.id]
            const isCorrect = userAnswer === q.correctAnswer
            
            return (
              <div 
                key={q.id} 
                className={`question-card ${isCorrect ? 'correct' : 'incorrect'}`}
              >
                <div className="question-text">
                  問{index + 1}. {q.question}
                </div>
                <div className="options">
                  {q.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={`option-button ${
                        optIndex === q.correctAnswer ? 'correct' : ''
                      } ${
                        optIndex === userAnswer && optIndex !== q.correctAnswer ? 'incorrect' : ''
                      }`}
                    >
                      {option}
                      {optIndex === q.correctAnswer && ' ✓'}
                      {optIndex === userAnswer && optIndex !== q.correctAnswer && ' ✗'}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => handleShowExplanation(q.id)}
                  style={{ 
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.25rem',
                    cursor: 'pointer'
                  }}
                >
                  {showExplanation[q.id] ? '解説を隠す' : '解説を見る'}
                </button>
                {showExplanation[q.id] && (
                  <div className="explanation">
                    {q.explanation}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
        />
      </div>
      
      <div className="question-card">
        <div className="question-text">
          問{currentQuestionIndex + 1} / {questions.length}: {currentQuestion.question}
        </div>
        
        <div className="options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${
                selectedAnswers[currentQuestion.id] === index ? 'selected' : ''
              }`}
              onClick={() => handleAnswerSelect(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button 
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          style={{
            padding: '0.75rem 1.5rem',
            background: currentQuestionIndex === 0 ? '#ccc' : '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: currentQuestionIndex === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          前の問題
        </button>

        {currentQuestionIndex === questions.length - 1 ? (
          <button 
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="submit-button"
            style={{ margin: 0 }}
          >
            採点する
          </button>
        ) : (
          <button 
            onClick={handleNext}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer'
            }}
          >
            次の問題
          </button>
        )}
      </div>
    </div>
  )
}