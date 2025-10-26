import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { PlayCircle, StopCircle, Users, MapPin, AlertCircle, CheckCircle, Phone, Navigation } from 'lucide-react';

interface DriverDashboardProps {
  onBack: () => void;
}

const passengers = [
  { id: 1, name: 'Maria Silva', seat: 5, stop: 'Praça do Centro', checkedIn: false, status: 'waiting' },
  { id: 2, name: 'João Pedro', seat: 8, stop: 'Rua Principal', checkedIn: false, status: 'waiting' },
  { id: 3, name: 'Ana Costa', seat: 12, stop: 'Praça do Centro', checkedIn: true, status: 'onboard' },
  { id: 4, name: 'Carlos Santos', seat: 3, stop: 'Terminal', checkedIn: true, status: 'onboard' },
  { id: 5, name: 'Beatriz Lima', seat: 15, stop: 'Rua Principal', checkedIn: false, status: 'waiting' }
];

export function DriverDashboard({ onBack }: DriverDashboardProps) {
  const [tripActive, setTripActive] = useState(false);
  const [passengerList, setPassengerList] = useState(passengers);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleCheckIn = (id: number) => {
    setPassengerList(prev => prev.map(p => 
      p.id === id ? { ...p, checkedIn: true, status: 'onboard' as const } : p
    ));
  };

  const handleSendAlert = (message: string) => {
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  const checkedInCount = passengerList.filter(p => p.checkedIn).length;

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-emerald-600 dark:bg-emerald-700 text-white px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="mb-1">Painel do Motorista</h1>
            <p className="text-sm text-emerald-100">VAN-001 • João Silva</p>
          </div>
          <Button variant="ghost" className="text-white hover:bg-emerald-700" onClick={onBack}>
            Sair
          </Button>
        </div>

        {/* Trip Control */}
        <Card className="bg-white/10 backdrop-blur border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-white text-sm">Status da Viagem</Label>
                <p className="text-emerald-100 text-xs mt-1">
                  {tripActive ? 'Viagem em andamento' : 'Aguardando início'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {tripActive ? (
                  <Button 
                    className="bg-red-500 hover:bg-red-600 text-white"
                    onClick={() => setTripActive(false)}
                  >
                    <StopCircle className="w-4 h-4 mr-2" />
                    Encerrar
                  </Button>
                ) : (
                  <Button 
                    className="bg-white text-emerald-600 hover:bg-emerald-50"
                    onClick={() => setTripActive(true)}
                  >
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Iniciar
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="text-2xl text-gray-900 dark:text-white mb-1">{checkedInCount}/{passengerList.length}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Embarcados</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-2xl text-gray-900 dark:text-white mb-1">4</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Paradas</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Navigation className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <p className="text-2xl text-gray-900 dark:text-white mb-1">8.5</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">km restantes</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-2"
              onClick={() => handleSendAlert('Atrasado 5 minutos')}
            >
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <span className="text-xs">Avisar Atraso</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-2"
              onClick={() => handleSendAlert('Chegando em 2 minutos')}
            >
              <Navigation className="w-5 h-5 text-blue-600" />
              <span className="text-xs">Chegando</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-2"
              onClick={() => handleSendAlert('Desvio de rota temporário')}
            >
              <MapPin className="w-5 h-5 text-orange-600" />
              <span className="text-xs">Desvio</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-auto py-3 flex-col gap-2"
              onClick={() => handleSendAlert('Viagem cancelada')}
            >
              <StopCircle className="w-5 h-5 text-red-600" />
              <span className="text-xs">Cancelar</span>
            </Button>
          </CardContent>
        </Card>

        {/* Passenger List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Lista de Passageiros</CardTitle>
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                {passengerList.length} reservados
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {passengerList.map((passenger) => (
              <div 
                key={passenger.id}
                className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                  passenger.checkedIn 
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' 
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
              >
                <Avatar className={`w-10 h-10 ${passenger.checkedIn ? 'bg-emerald-600' : 'bg-gray-400'}`}>
                  <AvatarFallback className={`${passenger.checkedIn ? 'bg-emerald-600' : 'bg-gray-400'} text-white`}>
                    {passenger.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-gray-900 dark:text-white">{passenger.name}</p>
                    {passenger.checkedIn && (
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Assento {passenger.seat} • {passenger.stop}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button 
                    size="icon" 
                    variant="ghost"
                    className="text-emerald-600 dark:text-emerald-400"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  {!passenger.checkedIn && (
                    <Button 
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      onClick={() => handleCheckIn(passenger.id)}
                    >
                      Check-in
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Route Map Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Rota de Hoje</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-8 text-center">
              <MapPin className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Unifeso - Centro</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">4 paradas • 8.5 km • 30 min</p>
              <Button variant="outline" className="mt-4" size="sm">
                Abrir Navegação
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Confirmation Dialog */}
      <Dialog open={showAlert} onOpenChange={setShowAlert}>
        <DialogContent className="max-w-sm">
          <div className="text-center space-y-4 py-4">
            <div className="flex justify-center">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-full p-4">
                <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white mb-2">Alerta Enviado!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                "{alertMessage}" foi enviado para todos os passageiros
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
