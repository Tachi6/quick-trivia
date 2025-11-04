import { BrowserRouter, Routes, Route } from 'react-router';

import './App.css';

import { SettingsProvider } from './contexts/SettingsContext';
import { RecordsProvider } from './contexts/RecordsContext';
import { UserAnswersProvider } from './contexts/UserAnswersContext';

import { Rules } from './views/Rules';
import { Play } from './views/Play';
import { Settings } from './views/Settings';
import { Records } from './views/Records';
import { About } from './views/About';
import { NoRoute } from './views/NoRoute';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  return (
    <SettingsProvider>
      <UserAnswersProvider>
        <RecordsProvider>
          <BrowserRouter>
            <Header />
            <Routes>
              <Route path="/" element={<Play />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/rules" element={<Rules />} />
              <Route path="/records" element={<Records />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NoRoute />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </RecordsProvider>
      </UserAnswersProvider>
    </SettingsProvider>
  );
}

export default App;
