import { useContext } from 'react';

import SettingsContext from '../contexts/SettingsContext';

export const InitCard = ({ hasQuestions }) => {
  const { totalTime } = useContext(SettingsContext);

  return (
    <div className="card align-center text-card">
      {!hasQuestions && <p>There are not enough questions with your settings. Try another settings.</p>}
      {hasQuestions && (
        <p>
          Concentrate and answer the maximum number of questions in {totalTime} seconds, but be careful with wrong
          answers, they will subtract {totalTime === 60 ? 2 : 1} second from your time.
        </p>
      )}
      {hasQuestions && <p>GOOD LUCK!!!</p>}
    </div>
  );
};
