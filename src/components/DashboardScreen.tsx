import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Clock, Users, AlertCircle, Navigation } from 'lucide-react';

interface DashboardScreenProps {
  onNavigate: (screen: string) => void;
}

export function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  const [activeTrip] = useState({
    vanId: 'VAN-001',
    driver: 'João Silva',
    route: 'Unifeso - Centro',
    eta: '8 min',
    distance: '2.3 km',
    passengers: 12,
    capacity: 15,
    status: 'active' as const
  });

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 dark:text-white">Olá, Maria!</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Sua próxima viagem está a caminho</p>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative flex-1 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-gray-800 dark:to-gray-700">
        {/* Mock Map */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            {/* Van Marker */}
            <div className="relative inline-block">
              <div className="bg-emerald-600 rounded-full p-4 shadow-2xl animate-pulse">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 5H3c-1.1 0-2 .9-2 2v9h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-4-6zM6 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm10.5-7.5l2.5 3.5H15V10h1.5zM18 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
              </div>
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                <div className="bg-emerald-600 w-2 h-2 rounded-full"></div>
              </div>
            </div>
            
            {/* Route Line (simplified) */}
            <div className="text-gray-500 dark:text-gray-400 opacity-50">
              <svg className="w-full h-32" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10,80 Q 30,20 50,50 T 90,20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="4,4" />
              </svg>
            </div>
          </div>
        </div>

        {/* ETA Card */}
        <div className="absolute top-4 left-4 right-4">
          <Card className="bg-white/95 dark:bg-gray-800/95 backdrop-blur border-0 shadow-xl">
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-full p-2">
                    <Navigation className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Chegada estimada</p>
                    <p className="text-emerald-600 dark:text-emerald-400">{activeTrip.eta}</p>
                  </div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  Em rota
                </Badge>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>{activeTrip.distance}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                  <Users className="w-4 h-4" />
                  <span>{activeTrip.passengers}/{activeTrip.capacity}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Live Update Banner */}
        <div className="absolute bottom-24 left-4 right-4">
          <div className="bg-blue-500 text-white rounded-lg p-3 shadow-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm">Van está 2 minutos de você</p>
              <p className="text-xs opacity-90">Motorista: {activeTrip.driver}</p>
            </div>
          </div>
        </div>

        {/* Recenter Button */}
        <Button 
          size="icon" 
          className="absolute bottom-36 right-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg rounded-full w-12 h-12 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <MapPin className="w-5 h-5" />
        </Button>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-2 py-2 safe-area-inset-bottom">
        <div className="flex items-center justify-around">
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-emerald-600 dark:text-emerald-400"
            onClick={() => onNavigate('dashboard')}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span className="text-xs">Home</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-gray-600 dark:text-gray-400"
            onClick={() => onNavigate('reservations')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs">Reservas</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-gray-600 dark:text-gray-400"
            onClick={() => onNavigate('chat')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-xs">Chat</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-gray-600 dark:text-gray-400"
            onClick={() => onNavigate('profile')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs">Perfil</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
