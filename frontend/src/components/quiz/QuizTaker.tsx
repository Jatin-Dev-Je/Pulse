"use client";

import React, { useState } from "react";
import type { QuizQuestion } from "@/types/quiz";
import QuizResults from "./QuizResults";

interface QuizTakerProps {
  questions: QuizQuestion[];
  onBack: () => void;
  onComplete: (score: number, answers: Record<string, string>) => void;
}

export default function QuizTaker({ questions, onBack, onComplete }: QuizTakerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{
    isCorrect?: boolean;
    explanation?: string;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  
  const handleSelectAnswer = (answer: string) => {
    if (feedback) return; // Prevent changing answer when feedback is shown
    
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const handleCheckAnswer = () => {
    const selectedAnswer = selectedAnswers[currentQuestion.id];
    
    if (!selectedAnswer) return; // No answer selected
    
    if (currentQuestion.choices) {
      // For multiple choice questions
      const isCorrect = selectedAnswer === currentQuestion.answer;
      
      setFeedback({
        isCorrect,
        explanation: currentQuestion.explanation
      });
      
      if (isCorrect) {
        setScore(prevScore => prevScore + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    
    if (isLastQuestion) {
      setQuizCompleted(true);
      onComplete(score, selectedAnswers);
    } else {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1);
      setFeedback(null);
    }
  };

  const isMultipleChoice = Boolean(currentQuestion?.choices?.length);
  const selectedAnswer = selectedAnswers[currentQuestion?.id];
  const hasSelectedAnswer = Boolean(selectedAnswer);

  // Show results when quiz is completed
  if (quizCompleted) {
    return (
      <QuizResults
        score={score}
        totalQuestions={questions.length}
        onRetakeQuiz={() => {
          setCurrentQuestionIndex(0);
          setSelectedAnswers({});
          setFeedback(null);
          setScore(0);
          setQuizCompleted(false);
        }}
        onNewQuiz={() => {
          setQuizCompleted(false);
          onBack();
        }}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col text-white">
      {/* Quiz Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
          <span>Progress</span>
          <span>{currentQuestionIndex + 1}/{questions.length}</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#6366F1] rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <div className="flex items-start gap-3">
          <div className="bg-gray-800 px-2.5 py-1 rounded-lg text-sm text-gray-300">
            {isMultipleChoice ? "Multiple Choice" : "Short Answer"}
          </div>
          <h2 className="text-xl font-medium">Question {currentQuestionIndex + 1}</h2>
        </div>
        <p className="mt-4 text-lg">{currentQuestion?.prompt}</p>
      </div>

      {/* Answer Options */}
      <div className="flex-grow">
        {isMultipleChoice && currentQuestion.choices && (
          <div className="space-y-3">
            {currentQuestion.choices.map((choice, index) => {
              const isSelected = selectedAnswer === choice;
              const showCorrect = feedback !== null && choice === currentQuestion.answer;
              const showIncorrect = feedback !== null && isSelected && !showCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(choice)}
                  disabled={feedback !== null}
                  className={`w-full p-4 rounded-lg border text-left transition-all ${
                    isSelected
                      ? showIncorrect
                        ? "border-red-500 bg-red-500/10"
                        : showCorrect
                        ? "border-green-500 bg-green-500/10"
                        : "border-[#6366F1] bg-[#6366F1]/10"
                      : showCorrect
                      ? "border-green-500 bg-green-500/10"
                      : "border-gray-700 bg-gray-800/30 hover:border-gray-600"
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full mr-3 flex items-center justify-center ${
                      isSelected
                        ? showIncorrect
                          ? "bg-red-500"
                          : showCorrect
                          ? "bg-green-500"
                          : "bg-[#6366F1]"
                        : showCorrect
                        ? "bg-green-500"
                        : "bg-gray-700"
                    }`}>
                      {isSelected && !showIncorrect && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                        </svg>
                      )}
                      {showCorrect && !isSelected && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                        </svg>
                      )}
                      {showIncorrect && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                        </svg>
                      )}
                    </div>
                    <span>{choice}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Feedback Message */}
      {feedback && (
        <div className={`mt-6 p-4 rounded-lg ${feedback.isCorrect ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'}`}>
          <div className="font-medium mb-1">
            {feedback.isCorrect ? "Correct!" : "Incorrect."}
          </div>
          {currentQuestion.explanation && <p className="text-sm text-gray-300">{currentQuestion.explanation}</p>}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
        >
          Exit Quiz
        </button>

        <div className="flex gap-3">
          {currentQuestionIndex > 0 && (
            <button
              onClick={handlePreviousQuestion}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
            >
              Previous
            </button>
          )}

          {!feedback && (
            <button
              onClick={handleCheckAnswer}
              disabled={!hasSelectedAnswer}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                hasSelectedAnswer
                  ? "bg-[#6366F1] hover:bg-[#5355CC] text-white"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
              }`}
            >
              Check
            </button>
          )}

          {feedback && (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2 bg-[#6366F1] hover:bg-[#5355CC] text-white rounded-lg font-medium transition-colors"
            >
              {isLastQuestion ? "Finish" : "Next"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}