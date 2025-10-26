import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { MapPin, Clock, Users, Calendar, ArrowLeft } from 'lucide-react';

interface ReservationsScreenProps {
  onNavigate: (screen: string) => void;
}

const routes = [
  {
    id: 1,
    name: 'Unifeso - Centro',
    departure: '07:00',
    arrival: '07:30',
    duration: '30 min',
    available: 3,
    total: 15,
    driver: 'João Silva',
    days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
  },
  {
    id: 2,
    name: 'Unifeso - Várzea',
    departure: '07:15',
    arrival: '07:50',
    duration: '35 min',
    available: 7,
    total: 15,
    driver: 'Maria Santos',
    days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
  },
  {
    id: 3,
    name: 'Unifeso - São Sebastião',
    departure: '06:45',
    arrival: '07:25',
    duration: '40 min',
    available: 1,
    total: 12,
    driver: 'Pedro Oliveira',
    days: ['Seg', 'Qua', 'Sex']
  }
];

export function ReservationsScreen({ onNavigate }: ReservationsScreenProps) {
  const [selectedRoute, setSelectedRoute] = useState<typeof routes[0] | null>(null);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const seats = Array.from({ length: selectedRoute?.total || 15 }, (_, i) => ({
    number: i + 1,
    occupied: i < (selectedRoute?.total || 15) - (selectedRoute?.available || 0)
  }));

  const handleReserve = () => {
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setSelectedRoute(null);
      setSelectedSeat(null);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h2 className="text-gray-900 dark:text-white">Reservar Trajeto</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Escolha sua rota</p>
          </div>
        </div>
      </div>

      {/* Date Selector */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['Seg 27', 'Ter 28', 'Qua 29', 'Qui 30', 'Sex 31'].map((day, index) => (
            <Button
              key={day}
              variant={index === 0 ? 'default' : 'outline'}
              className={index === 0 ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}
              size="sm"
            >
              {day}
            </Button>
          ))}
        </div>
      </div>

      {/* Routes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {routes.map((route) => (
          <Card 
            key={route.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-emerald-200 dark:hover:border-emerald-800"
            onClick={() => setSelectedRoute(route)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="text-gray-900 dark:text-white">{route.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Motorista: {route.driver}</p>
                </div>
                <Badge 
                  variant={route.available > 5 ? 'default' : route.available > 0 ? 'secondary' : 'destructive'}
                  className={route.available > 5 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}
                >
                  {route.available} vagas
                </Badge>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{route.departure} - {route.arrival}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{route.days.join(', ')}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-emerald-600 h-2 rounded-full transition-all" 
                    style={{ width: `${((route.total - route.available) / route.total) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {route.total - route.available}/{route.total}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Seat Selection Dialog */}
      <Dialog open={selectedRoute !== null} onOpenChange={() => setSelectedRoute(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Selecione seu assento</DialogTitle>
            <DialogDescription>
              {selectedRoute?.name} - {selectedRoute?.departure}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Driver */}
            <div className="flex justify-center">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-3 w-16 flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                </svg>
              </div>
            </div>

            {/* Seats Grid */}
            <div className="grid grid-cols-4 gap-2 max-h-64 overflow-y-auto p-2">
              {seats.map((seat) => (
                <Button
                  key={seat.number}
                  variant={selectedSeat === seat.number ? 'default' : 'outline'}
                  disabled={seat.occupied}
                  className={`h-12 ${
                    selectedSeat === seat.number 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                      : seat.occupied 
                      ? 'bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed' 
                      : ''
                  }`}
                  onClick={() => setSelectedSeat(seat.number)}
                >
                  {seat.number}
                </Button>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-sm justify-center">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Disponível</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Ocupado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-600 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Selecionado</span>
              </div>
            </div>

            <Button 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              size="lg"
              disabled={selectedSeat === null}
              onClick={handleReserve}
            >
              Confirmar Reserva
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="max-w-sm">
          <div className="text-center space-y-4 py-4">
            <div className="flex justify-center">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-full p-4">
                <svg className="w-12 h-12 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white mb-2">Reserva Confirmada!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Assento {selectedSeat} reservado com sucesso
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bottom Navigation */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-2 py-2">
        <div className="flex items-center justify-around">
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-gray-600 dark:text-gray-400"
            onClick={() => onNavigate('dashboard')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs">Home</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-col h-auto py-2 px-4 gap-1 text-emerald-600 dark:text-emerald-400"
            onClick={() => onNavigate('reservations')}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z" />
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
