
import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppRoutes } from './router';
import SplashScreen from './components/SplashScreen';

function App() {
  const { i18n } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
      <BrowserRouter basename={__BASE_PATH__}>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
