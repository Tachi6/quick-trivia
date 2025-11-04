import { createContext, useCallback, useContext, useEffect, useState } from 'react';

import SettingsContext from './SettingsContext';

import UserAnswersContext from './UserAnswersContext';

const RecordsContext = createContext();

export const RecordsProvider = ({ children }) => {
  const [records, setRecords] = useState({
    60: [],
    30: [],
  });
  const [saveRecord, setSaveRecord] = useState(false);

  const { settings, totalTime } = useContext(SettingsContext);
  const { userAnswers } = useContext(UserAnswersContext);

  // To load saved records on first time from local storage if is not empty
  useEffect(() => {
    const savedRecords = localStorage.getItem('savedRecords');

    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    }
  }, []);

  // Mantain function without re-renders.
  const updateRecords = useCallback(() => {
    const newRecord = {
      date: new Date().toISOString(),
      correct: userAnswers.correct,
      wrong: userAnswers.wrong,
      category: settings.category,
      difficulty: settings.difficulty,
      type: settings.type,
    };

    // Update records sorted
    const newRecords = {
      [totalTime]: [...records[totalTime], newRecord].sort((a, b) => {
        if (a.correct !== b.correct) {
          return b.correct - a.correct;
        } else {
          return a.wrong - b.wrong;
        }
      }),
    };

    setRecords({ ...records, ...newRecords });
    // Update local ttorage
    localStorage.setItem('savedRecords', JSON.stringify({ ...records, ...newRecords }));
    // Change save record to prevent infinite re-renders
    setSaveRecord(false);
  }, [records, settings, totalTime, userAnswers]);

  // Update records only if save records is needed, to prevent infinite re-renders
  useEffect(() => {
    if (saveRecord) {
      updateRecords();
    }
  }, [saveRecord, updateRecords]);

  return (
    <RecordsContext.Provider value={{ records, setSaveRecord, updateRecords }}>{children}</RecordsContext.Provider>
  );
};

export default RecordsContext;
