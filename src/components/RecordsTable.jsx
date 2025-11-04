export const RecordsTable = ({ recordsList }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Correct</th>
          <th>Wrong</th>
          <th>Category</th>
          <th>Difficulty</th>
          <th>Type</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {recordsList.map((record, index) => (
          <tr key={record.date}>
            <td>{index + 1}</td>
            <td>{record.correct}</td>
            <td>{record.wrong}</td>
            <td>{record.category}</td>
            <td>{record.difficulty}</td>
            <td>{record.type}</td>
            <td>{record.date.slice(0, 10)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
