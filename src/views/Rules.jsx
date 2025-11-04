export const Rules = () => {
  return (
    <section className="content text-view">
      <h2>Rules of the game</h2>
      <ul>
        <li>- Answer the maximum number of questions in the available time.</li>
        <li>- After a mistake you must keep trying to find the correct answer.</li>
        <li>- Each wrong answer subtracts a some seconds of your countdown timer.</li>
        <li>- You can select the total time of countdown timer from settings, 60 seconds or 30 seconds.</li>
        <li>
          - You can select the category of the questions from settings, Geography, History, Sports, Science & Nature,
          General and All Categories.
        </li>
        <li>- You can select the difficulty level of the questions from settings, Easy, Medium or Hard.</li>
        <li>
          - You can select the type of answers from settings, all types (including true/false) and only multiple choice.
        </li>
      </ul>
    </section>
  );
};
