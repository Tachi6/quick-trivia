import { useContext, useState } from 'react';

import UserAnswersContext from '../contexts/UserAnswersContext';

import { QuestionCard } from './QuestionCard';

export const QuestionsList = ({ questions, wrongAnswer }) => {
  const [questionScroll, setQuestionScroll] = useState(0);

  const { userAnswers, setUserAnswers } = useContext(UserAnswersContext);

  const scrollStep = window.innerWidth <= 500 ? 360 : 470;

  // Actions when user click ans answer
  const updateUserAnswers = (isCorrect) => {
    if (isCorrect) {
      // Update user answers
      setUserAnswers({ ...userAnswers, correct: userAnswers.correct + 1 });
      // Change question (scrolling container div) after waiting 500 milliseconds
      setTimeout(() => setQuestionScroll(questionScroll - scrollStep), 500);
    } else {
      // Update user answers
      setUserAnswers({ ...userAnswers, wrong: userAnswers.wrong + 1 });
      // Substract time
      wrongAnswer();
    }
  };

  return (
    <div className="questions-list-container align-center">
      <div className="questions-list" style={{ left: questionScroll }}>
        {questions.map((question) => (
          <QuestionCard
            key={question.question + question.category}
            category={question.category}
            type={question.type}
            difficulty={question.difficulty}
            question={question.question}
            correctAnswer={question.correct_answer}
            incorrectAnswers={question.incorrect_answers}
            updateUserAnswers={updateUserAnswers}
          />
        ))}
      </div>
    </div>
  );
};
