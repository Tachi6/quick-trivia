import { useCallback, useContext, useState } from 'react';

import SettingsContext from '../contexts/SettingsContext';

const apiUrl = 'https://opentdb.com/api.php?type=multiple';

const obtainCategory = (category) => {
  switch (category) {
    case 'General':
      return '&category=9';
    case 'History':
      return '&category=23';
    case 'Geography':
      return '&category=22';
    case 'Science & Nature':
      return '&category=17';
    case 'Sports':
      return '&category=21';
    default:
      return '';
  }
};

export const useObtainQuestions = () => {
  const [questions, setQuestions] = useState([]);

  const { settings } = useContext(SettingsContext);

  // Used callback for obtain questions without re-renders, maintain function in memory
  // and update url when settings change.
  const obtainQuestions = useCallback(async () => {
    const number = `&amount=${settings.time === '60 seconds' ? 50 : 25}`;
    const category = obtainCategory(settings.category);
    const difficulty = `&difficulty=${settings.difficulty.toLowerCase()}`;
    const type = settings.type === 'All types' ? '' : '&type=multiple';

    const response = await fetch(`${apiUrl}${number}${category}${difficulty}${type}`);
    const data = await response.json();

    setQuestions(data.results);
  }, [settings]);

  return {
    questions,
    obtainQuestions,
  };
};
