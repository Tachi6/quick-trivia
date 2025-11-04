import { useContext } from 'react';

import UserAnswersContext from '../contexts/UserAnswersContext';

export const EndCard = () => {
  const { userAnswers } = useContext(UserAnswersContext);

  return (
    <div className="card align-center text-card">
      <p>END OF GAME!!!</p>
      <p>Here are your results:</p>
      <p>{userAnswers.correct} correct answers</p>
      <p>{userAnswers.wrong} wrong answers</p>
    </div>
  );
};
