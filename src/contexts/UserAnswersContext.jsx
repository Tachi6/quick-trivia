import { createContext, useState } from 'react';

const UserAnswersContext = createContext();

export const UserAnswersProvider = ({ children }) => {
  const [userAnswers, setUserAnswers] = useState({
    correct: 0,
    wrong: 0,
  });

  return <UserAnswersContext.Provider value={{ userAnswers, setUserAnswers }}>{children}</UserAnswersContext.Provider>;
};

export default UserAnswersContext;
