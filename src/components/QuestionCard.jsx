import { useRef, useState } from 'react';

const sanitize = (text) =>
  text
    .replaceAll('&quot;', '"')
    .replaceAll('&#039;', "'")
    .replaceAll('&amp;', '&')
    .replaceAll('&AMP;', '&')
    .replaceAll('&deg;', 'º')
    .replaceAll('&shy;', '\u00AD')
    .replaceAll('&rdquo;', '”')
    .replaceAll('&ldquo;', '“')
    .replaceAll('&rsquo;', '’')
    .replaceAll('&lsquo;', '‘')
    .replaceAll('&lrm;', '')
    .replaceAll('KNOWLEDGE', '')
    .replaceAll('&AElig;', 'Æ')
    .replaceAll('&hellip;', '…')
    .replaceAll('&aacute;', 'á')
    .replaceAll('&eacute;', 'é')
    .replaceAll('&iacute;', 'í')
    .replaceAll('&oacute;', 'ó')
    .replaceAll('&uacute;', 'ú')
    .replaceAll('&ntilde;', 'ñ')
    .replaceAll('&agrave;', 'à')
    .replaceAll('&egrave;', 'è')
    .replaceAll('&ograve;', 'ò');

export const QuestionCard = ({
  category,
  difficulty,
  question,
  correctAnswer,
  incorrectAnswers,
  updateUserAnswers,
}) => {
  // To maintain reference of answers pressed
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  // Sort answers
  const answers = useRef([...incorrectAnswers, correctAnswer].sort(() => Math.random() - 0.5));

  // To set ccs classes, to see icon and background color when selected answers changes
  const isCorrectAnswer = (answer) => {
    if (selectedAnswers.includes(answer) && answer === correctAnswer) return 'check';
    if (selectedAnswers.includes(answer) && answer !== correctAnswer) return 'close';
    return '';
  };

  // Click action forn every answer and check if is pressed to don´t press two times
  const selectAnswer = (answer) => {
    if (!selectedAnswers.includes(answer)) {
      setSelectedAnswers([...selectedAnswers, answer]);
      updateUserAnswers(answer === correctAnswer);
    }
  };

  return (
    <div className="card">
      <div className="types">
        <p>Category: {sanitize(category.toUpperCase())}</p>
        <p>Difficulty: {sanitize(difficulty.toUpperCase())}</p>
      </div>
      <p className="question">{sanitize(question)}</p>
      <div className="answers">
        {answers.current.map((answer) => (
          <p
            key={question + answer}
            className={`answer ${isCorrectAnswer(answer)}`}
            onClick={() => selectAnswer(answer)}
          >
            {sanitize(answer)}
            <span className={isCorrectAnswer(answer)}></span>
          </p>
        ))}
      </div>
    </div>
  );
};
