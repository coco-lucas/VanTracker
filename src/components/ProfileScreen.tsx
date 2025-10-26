import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { ArrowLeft, Calendar, MapPin, Clock, Bell, Moon, LogOut, ChevronRight } from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const tripHistory = [
  {
    id: 1,
    route: 'Unifeso - Centro',
    date: '26 Out 2024',
    time: '07:00 - 07:30',
    status: 'completed'
  },
  {
    id: 2,
    route: 'Unifeso - Centro',
    date: '25 Out 2024',
    time: '07:00 - 07:30',
    status: 'completed'
  },
  {
    id: 3,
    route: 'Unifeso - Várzea',
    date: '24 Out 2024',
    time: '07:15 - 07:50',
    status: 'completed'
  }
];

export function ProfileScreen({ onNavigate, darkMode, onToggleDarkMode }: ProfileScreenProps) {
  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h2 className="text-gray-900 dark:text-white">Meu Perfil</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Gerencie suas informações</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* User Info Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 bg-emerald-600">
                <AvatarFallback className="bg-emerald-600 text-white text-2xl">MS</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-gray-900 dark:text-white mb-1">Maria Silva</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">maria.silva@unifeso.edu.br</p>
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  Aluna Ativa
                </Badge>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600 dark:text-gray-400">Curso:</span>
                <span className="text-gray-900 dark:text-white">Engenharia</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600 dark:text-gray-400">Matrícula:</span>
                <span className="text-gray-900 dark:text-white">2024001234</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600 dark:text-gray-400">Membro desde:</span>
                <span className="text-gray-900 dark:text-white">Jan 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-emerald-600 dark:text-emerald-400 mb-1">47</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Viagens</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-emerald-600 dark:text-emerald-400 mb-1">142</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">km rodados</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-emerald-600 dark:text-emerald-400 mb-1">12</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">kg CO₂ evitados</p>
            </CardContent>
          </Card>
        </div>

        {/* Trip History */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Viagens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {tripHistory.map((trip) => (
              <div key={trip.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-full p-2">
                  <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 5H3c-1.1 0-2 .9-2 2v9h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-4-6zM6 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm10.5-7.5l2.5 3.5H15V10h1.5zM18 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">{trip.route}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{trip.date} • {trip.time}</p>
                </div>
                <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Ver histórico completo
            </Button>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Configurações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-500" />
                <div>
                  <Label className="text-sm text-gray-900 dark:text-white">Notificações Push</Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Receber alertas de viagem</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-gray-500" />
                <div>
                  <Label className="text-sm text-gray-900 dark:text-white">Modo Escuro</Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Tema escuro do aplicativo</p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={onToggleDarkMode} />
            </div>

            <Separator />

            <Button variant="ghost" className="w-full justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <span className="text-sm">Calendário Acadêmico</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </Button>

            <Button variant="ghost" className="w-full justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Preferências</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </Button>

            <Separator />

            <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400">
              <LogOut className="w-5 h-5 mr-3" />
              <span className="text-sm">Sair da conta</span>
            </Button>
          </CardContent>
        </Card>

        {/* Version Info */}
        <div className="text-center text-xs text-gray-500 dark:text-gray-400 pb-20">
          VanTrack v1.0.0 • Made with ❤️ for Unifeso
        </div>
      </div>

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
            className="flex-col h-auto py-2 px-4 gap-1 text-emerald-600 dark:text-emerald-400"
            onClick={() => onNavigate('profile')}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
            <span className="text-xs">Perfil</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
