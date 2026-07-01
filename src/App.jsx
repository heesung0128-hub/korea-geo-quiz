import React, { useState } from 'react';
import { MapPin, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import SouthKoreaMap from './components/SouthKoreaMap';
import { quizData } from './data/quizData';

function App() {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quizData[currentQuestionIdx];

  const handleOptionClick = (option) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < quizData.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowResults(false);
  };

  return (
    <>
      <div className="floating-bg"></div>
      <div className="floating-bg two"></div>
      
      <div className="glass-panel fade-in">
        {showResults ? (
          <div className="results-screen">
            <Trophy size={64} color="var(--secondary)" />
            <h2>퀴즈 완료!</h2>
            <div className="score-display">
              {score} / {quizData.length}
            </div>
            <p className="text-muted">
              {score === quizData.length 
                ? '완벽합니다! 한국지리 마스터네요.' 
                : '수고하셨습니다. 다시 도전해보세요!'}
            </p>
            <button className="action-btn" onClick={resetQuiz} style={{ alignSelf: 'center' }}>
              <RotateCcw size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
              다시 풀기
            </button>
          </div>
        ) : (
          <div className="quiz-container">
            {/* Left Column: Interactive Map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin color="var(--secondary)" />
                대한민국 지리 퀴즈
              </h1>
              <SouthKoreaMap activeRegion={isAnswered ? currentQuestion.region : null} />
            </div>

            {/* Right Column: Question & Options */}
            <div className="question-card">
              <div className="question-header">
                Question {currentQuestionIdx + 1} of {quizData.length}
              </div>
              <div className="question-text">
                {currentQuestion.question}
              </div>

              <div className="options-grid">
                {currentQuestion.options.map((option, index) => {
                  let buttonClass = 'option-btn';
                  
                  if (isAnswered) {
                    if (option === currentQuestion.answer) {
                      buttonClass += ' correct';
                    } else if (option === selectedOption) {
                      buttonClass += ' incorrect';
                    }
                  } else if (option === selectedOption) {
                    buttonClass += ' selected';
                  }

                  return (
                    <button
                      key={index}
                      className={buttonClass}
                      onClick={() => handleOptionClick(option)}
                      disabled={isAnswered}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <button className="action-btn fade-in" onClick={handleNextQuestion}>
                  {currentQuestionIdx === quizData.length - 1 ? '결과 보기' : '다음 문제'}
                  <ArrowRight size={20} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'middle' }} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
