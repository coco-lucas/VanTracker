import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ReservationsScreen } from './components/ReservationsScreen';
import { LiveTrackingScreen } from './components/LiveTrackingScreen';
import { ChatScreen } from './components/ChatScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { DriverDashboard } from './components/DriverDashboard';
import { Button } from './components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

type Screen = 'onboarding' | 'login' | 'dashboard' | 'reservations' | 'tracking' | 'chat' | 'profile' | 'driver';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [darkMode, setDarkMode] = useState(false);
  const [showDriverSwitch, setShowDriverSwitch] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = () => {
    setCurrentScreen('dashboard');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('login');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="relative">
      <Toaster richColors position="top-center" />
      {/* Dark Mode Toggle (only on main screens) */}
      {currentScreen !== 'onboarding' && currentScreen !== 'login' && currentScreen !== 'driver' && (
        <Button
          size="icon"
          variant="ghost"
          className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 shadow-lg rounded-full"
          onClick={toggleDarkMode}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      )}

      {/* Driver Mode Toggle (only on dashboard) */}
      {currentScreen === 'dashboard' && (
        <Button
          size="sm"
          variant="outline"
          className="fixed top-4 left-4 z-50 bg-white dark:bg-gray-800 shadow-lg"
          onClick={() => setCurrentScreen('driver')}
        >
          Modo Motorista
        </Button>
      )}

      {/* Screens */}
      {currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
      
      {currentScreen === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      
      {currentScreen === 'dashboard' && (
        <DashboardScreen onNavigate={handleNavigate} />
      )}
      
      {currentScreen === 'reservations' && (
        <ReservationsScreen onNavigate={handleNavigate} />
      )}
      
      {currentScreen === 'tracking' && (
        <LiveTrackingScreen onNavigate={handleNavigate} />
      )}
      
      {currentScreen === 'chat' && (
        <ChatScreen onNavigate={handleNavigate} />
      )}
      
      {currentScreen === 'profile' && (
        <ProfileScreen 
          onNavigate={handleNavigate} 
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      )}
      
      {currentScreen === 'driver' && (
        <DriverDashboard onBack={() => setCurrentScreen('dashboard')} />
      )}
    </div>
  );
}
