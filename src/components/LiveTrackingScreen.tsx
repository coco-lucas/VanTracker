import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Navigation, Phone, MessageCircle, AlertTriangle } from 'lucide-react';

interface LiveTrackingScreenProps {
  onNavigate: (screen: string) => void;
}

export function LiveTrackingScreen({ onNavigate }: LiveTrackingScreenProps) {
  const [eta, setEta] = useState(8);
  const [distance, setDistance] = useState(2.3);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => Math.max(1, prev - 0.5));
      setDistance(prev => Math.max(0.1, prev - 0.1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent px-4 py-3">
        <div className="flex items-center justify-between text-white">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-white/20"
            onClick={() => onNavigate('dashboard')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Rastreamento ao Vivo</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-white/20"
          >
            <Phone className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Full Screen Map */}
      <div className="relative flex-1 bg-gradient-to-br from-emerald-100 via-teal-100 to-blue-100 dark:from-gray-800 dark:via-gray-700 dark:to-gray-600">
        {/* Map Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Route Path */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path 
            d="M 50,600 Q 150,400 200,350 T 300,200" 
            stroke="url(#routeGradient)" 
            strokeWidth="6" 
            fill="none" 
            strokeLinecap="round"
            strokeDasharray="12,8"
          />
        </svg>

        {/* Destination Marker (You) */}
        <div className="absolute top-1/4 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
            <div className="relative bg-blue-600 rounded-full p-3 shadow-xl">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-blue-600 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
            Seu local
          </div>
        </div>

        {/* Van Marker (Animated) */}
        <div className="absolute bottom-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500 rounded-full animate-pulse"></div>
            <div className="relative bg-emerald-600 rounded-full p-4 shadow-2xl">
              <svg className="w-10 h-10 text-white transform rotate-45" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 5H3c-1.1 0-2 .9-2 2v9h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-4-6zM6 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm10.5-7.5l2.5 3.5H15V10h1.5zM18 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
              </svg>
            </div>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-emerald-600 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
            VAN-001
          </div>
        </div>

        {/* Recenter Button */}
        <Button 
          size="icon" 
          className="absolute top-20 right-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl rounded-full w-12 h-12 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <Navigation className="w-5 h-5" />
        </Button>
      </div>

      {/* Bottom Info Card */}
      <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-800 rounded-t-3xl shadow-2xl p-4 space-y-4">
        {/* ETA Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Chegada em</p>
            <p className="text-emerald-600 dark:text-emerald-400">{Math.floor(eta)} minutos</p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            Em movimento
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Distância: {distance.toFixed(1)} km</span>
            <span>Velocidade: 35 km/h</span>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (2.3 - distance) / 2.3 * 100)}%` }}
            />
          </div>
        </div>

        {/* Driver Info */}
        <Card className="bg-gray-50 dark:bg-gray-900 border-0">
          <div className="p-3 flex items-center gap-3">
            <div className="bg-emerald-600 rounded-full w-12 h-12 flex items-center justify-center text-white">
              JS
            </div>
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white">João Silva</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Motorista • VAN-001</p>
            </div>
            <Button size="icon" variant="ghost" className="text-emerald-600 dark:text-emerald-400">
              <MessageCircle className="w-5 h-5" />
            </Button>
            <Button size="icon" variant="ghost" className="text-emerald-600 dark:text-emerald-400">
              <Phone className="w-5 h-5" />
            </Button>
          </div>
        </Card>

        {/* Live Update */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              Van está atravessando trânsito moderado
            </p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
              Atualizado há 30 segundos
            </p>
          </div>
        </div>

        {/* Next Stops */}
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400">Próximas paradas:</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
              <span className="text-gray-900 dark:text-white">Praça do Centro - 2 min</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
              <span className="text-gray-600 dark:text-gray-400">Seu ponto - 8 min</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
              <span className="text-gray-600 dark:text-gray-400">Unifeso - 15 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
