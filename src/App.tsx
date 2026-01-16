import { AudioProvider } from './contexts/AudioContext';
import Header from './components/Header';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import { useAudioContext } from './contexts/AudioContext';
import { HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Starfield from './components/Starfield';
import KeyboardConsole from './components/KeyboardConsole';

function AppContent() {
  const { state, togglePlayPause } = useAudioContext();
  const [showHelp, setShowHelp] = useState(false);

  // Keyboard shortcut for spacebar
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePlayPause]);

  if (!state.soundsLoaded) {
    return <LoadingScreen progress={state.loadingProgress} />;
  }

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      background: 'linear-gradient(180deg, #FF9A8B 0%, #FF6A88 25%, #B06AB3 50%, #4568DC 75%, #2E3B5C 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: "'Space Grotesk', -apple-system, sans-serif",
    }}>
      {/* Stars */}
      <Starfield />

      {/* Moon - large */}
      <div style={{
        position: 'absolute',
        top: '8%',
        right: '15%',
        width: '90px',
        height: '90px',
        borderRadius: '50%',
        background: 'white',
        boxShadow: '0 0 40px rgba(255, 255, 255, 0.6)',
      }} />

      {/* Moon - small */}
      <div style={{
        position: 'absolute',
        top: '12%',
        right: '30%',
        width: '45px',
        height: '45px',
        borderRadius: '50%',
        background: '#FF6B9D',
        boxShadow: '0 0 25px rgba(255, 107, 157, 0.7)',
      }} />

      {/* Header */}
      <Header />

      {/* Error messages */}
      {state.error && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-500/90 text-white px-6 py-3 rounded-lg shadow-lg max-w-md">
          <p className="text-sm">{state.error}</p>
          <button
            onClick={() => state.error && window.location.reload()}
            className="mt-2 text-xs underline"
          >
            Refresh page
          </button>
        </div>
      )}

      {!state.error && state.usingGeneratedSounds && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#4ECDC4]/90 text-white px-6 py-3 rounded-lg shadow-lg max-w-md">
          <p className="text-sm">
            🎵 Using generated test sounds - Add audio files to{' '}
            <code className="bg-black/20 px-1 rounded text-xs">public/sounds/</code> for real audio
          </p>
        </div>
      )}

      {/* Keyboard Console at bottom */}
      <KeyboardConsole />

      {/* Help Button */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="bg-[#2D2D4A] hover:bg-[#3A3A5C] p-3 rounded-full shadow-lg transition-colors"
          aria-label="Show help"
        >
          <HelpCircle size={24} />
        </button>

        {showHelp && (
          <div className="absolute bottom-16 right-0 bg-[#25254A] p-6 rounded-lg shadow-xl max-w-sm border border-[#3A3A5C]">
            <h3 className="font-bold mb-3 text-lg">How to Use</h3>
            <ul className="space-y-2 text-sm text-[#B8B8D1]">
              <li>• Click drum pads to activate sounds</li>
              <li>• Click again to deactivate</li>
              <li>• Use transport controls to play/pause</li>
              <li>• Press Spacebar to play/pause</li>
            </ul>
            <button
              onClick={() => setShowHelp(false)}
              className="mt-4 text-[#4ECDC4] hover:text-[#95E1D3] text-sm"
            >
              Got it!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AudioProvider>
        <AppContent />
      </AudioProvider>
    </ErrorBoundary>
  );
}

export default App;
