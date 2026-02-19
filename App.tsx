import React, { useState, useEffect } from 'react';
import QuestionPaperGenerator from './components/QuestionPaperGenerator';
import ApiKeyEntry from './components/ApiKeyEntry';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    }
    setIsLoaded(true);
  }, []);

  const handleKeySubmit = (key: string) => {
    localStorage.setItem('gemini_api_key', key);
    setApiKey(key);
  };

  const handleLogout = () => {
    localStorage.removeItem('gemini_api_key');
    setApiKey(null);
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-transparent">
      {apiKey ? (
        <QuestionPaperGenerator apiKey={apiKey} onLogout={handleLogout} />
      ) : (
        <ApiKeyEntry onKeySubmit={handleKeySubmit} />
      )}
    </div>
  );
};

export default App;
