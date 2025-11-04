import { useRef, useState } from 'react';

export const useCountdown = (time) => {
  // To mantain time reference in every re-render
  const intervalRef = useRef(time);
  // When a wrong answer occurs, is setted to a number, then substract from time, and reset to 0
  const penalty = useRef(0.0);

  const [seconds, setSeconds] = useState(intervalRef.current);

  const start = () => {
    // To view seconds instantly when new game button is pressed
    setSeconds(intervalRef.current);

    // CountDown timer, updates every 250 milliseconds (to view when substract seconds)
    const countDown = setInterval(() => {
      // Update timer reference
      intervalRef.current = intervalRef.current - 0.25 - penalty.current;
      // Render new seconds
      setSeconds(intervalRef.current);
      // Reset penalty in case it was changed
      penalty.current = 0.0;
      // When coundown end, ends interval
      if (intervalRef.current <= 0) {
        endGame(countDown);
      }
    }, 250);
  };

  const endGame = (interval) => clearInterval(interval);

  const wrongAnswer = () => (penalty.current = 2.0);

  const resetTime = () => (intervalRef.current = time);

  return {
    seconds,
    start,
    wrongAnswer,
    resetTime,
  };
};
