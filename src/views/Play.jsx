import { useContext, useEffect, useRef, useState } from 'react';

import SettingsContext from '../contexts/SettingsContext';
import RecordsContext from '../contexts/RecordsContext';
import UserAnswersContext from '../contexts/UserAnswersContext';

import { useCountdown } from '../customHooks/useCountdown';
import { useObtainQuestions } from '../customHooks/useObtainQuestions';

import { QuestionsList } from '../components/QuestionsList';
import { InitCard } from '../components/InitCard';
import { EndCard } from '../components/EndCard';

export const Play = () => {
  // Control if is playing
  const [isPlaying, setIsPlaying] = useState(false);
  // Control if need message that there are no uestions
  const [hasQuestions, setHasQuestions] = useState(true);

  const { totalTime } = useContext(SettingsContext);
  const { setSaveRecord } = useContext(RecordsContext);
  const { userAnswers, setUserAnswers } = useContext(UserAnswersContext);

  const { questions, obtainQuestions } = useObtainQuestions();
  const { seconds, start, wrongAnswer, resetTime } = useCountdown(totalTime);

  // Init card is only needed on load play view, not need more when playing.
  // Changed without re-render when NEW GAME is clicked.
  const viewInitialCard = useRef(true);

  // When load the view, obtain questions and reset answers counter
  useEffect(() => {
    obtainQuestions();
    setUserAnswers({
      correct: 0,
      wrong: 0,
    });
  }, [obtainQuestions, setUserAnswers]);

  // When time ends, stop playing, show end confirmation, save record and obtain questions for new game
  useEffect(() => {
    if (seconds <= 0) {
      setIsPlaying(false);
      setSaveRecord(true);
      obtainQuestions();
    }
  }, [seconds, setSaveRecord, obtainQuestions]);

  // Reset variables and start game
  const newGame = () => {
    // No action if there are no questions or has an error
    if (!questions || questions.length === 0) {
      setHasQuestions(false);
      return;
    }
    // No need init card anymore when playing
    viewInitialCard.current = false;
    resetTime();
    setUserAnswers({
      correct: 0,
      wrong: 0,
    });
    setIsPlaying(true);
    start();
  };

  return (
    <section className="content play">
      <button
        onClick={newGame}
        style={{
          cursor: isPlaying ? 'default' : 'pointer',
          pointerEvents: isPlaying ? 'none' : 'auto',
        }}
      >
        {isPlaying ? `${seconds.toFixed(0)} seconds left` : 'NEW GAME'}
      </button>
      <div className="play-info align-center">
        <div className="types">
          <p>Correct answers:</p>
          <p>{userAnswers.correct}</p>
        </div>
        <div className="types">
          <p>Wrong answers:</p>
          <p>{userAnswers.wrong}</p>
        </div>
      </div>
      {viewInitialCard.current && <InitCard hasQuestions={hasQuestions} />}
      {seconds < totalTime && seconds > 0 && <QuestionsList questions={questions} wrongAnswer={wrongAnswer} />}
      {seconds <= 0 && <EndCard />}
    </section>
  );
};
