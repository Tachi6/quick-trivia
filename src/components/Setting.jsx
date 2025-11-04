import { useContext } from 'react';

import SettingsContext from '../contexts/SettingsContext';

export const Setting = ({ label, type, options }) => {
  const { settings, updateSetting } = useContext(SettingsContext);

  return (
    <>
      <h3>{label}</h3>
      <div className="settings-options">
        {options.map((option) => (
          <button
            key={option}
            className={settings[type] === option ? 'selected' : ''}
            onClick={() => updateSetting(type, option)}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  );
};
