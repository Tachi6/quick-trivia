import { createContext, useState } from 'react';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    time: '60 seconds',
    category: 'General',
    difficulty: 'Easy',
    type: 'All types',
  });

  // Change settings
  const updateSetting = (property, value) => {
    setSettings({ ...settings, [property]: value });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, totalTime: +`${settings.time.slice(0, 2)}.0` }}>
      {children}
    </SettingsContext.Provider>
  );
};

export default SettingsContext;
