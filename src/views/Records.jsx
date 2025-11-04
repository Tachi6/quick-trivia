import { useContext, useEffect, useState } from 'react';

import RecordsContext from '../contexts/RecordsContext';

import { RecordsTable } from '../components/RecordsTable';

export const Records = () => {
  const { records } = useContext(RecordsContext);

  const [buttonSelected, setButtonSelected] = useState('60');
  const [recordsList, setRecordsList] = useState([]);

  // Update records list in button click to select correct data (60 seconds or 30 seconds)
  useEffect(() => {
    setRecordsList(records[buttonSelected].slice(0, 10));
  }, [buttonSelected, records]);

  // Obtain number of seconds in button click
  const selectButtonAction = (e) => {
    setButtonSelected(e.target.textContent.slice(0, 2));
  };

  return (
    <section className="content records">
      <div className="records-buttons">
        <button className={buttonSelected === '60' ? 'selected' : ''} onClick={selectButtonAction}>
          60 seconds
        </button>
        <button className={buttonSelected === '30' ? 'selected' : ''} onClick={selectButtonAction}>
          30 seconds
        </button>
      </div>
      {recordsList.length === 0 && <p className="empty-records">There are no records.</p>}
      {recordsList.length > 0 && <RecordsTable recordsList={recordsList} />}
    </section>
  );
};
