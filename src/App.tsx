import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HomePage } from './pages/HomePage';

export const App: React.FC = () => {
  const [ambientPaused, setAmbientPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (query.matches) {
      setAmbientPaused(true);
    }
  }, []);

  const toggleAmbient = useCallback(() => {
    setAmbientPaused((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion={ambientPaused ? 'always' : 'user'}>
      <HomePage
        ambientPaused={ambientPaused}
        onToggleAmbient={toggleAmbient}
      />
    </MotionConfig>
  );
};

export default App;
