import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { ArrowLeft, Send, Smile, Paperclip } from 'lucide-react';

interface ChatScreenProps {
  onNavigate: (screen: string) => void;
}

interface Message {
  id: number;
  sender: 'driver' | 'user' | 'system';
  text: string;
  time: string;
  read?: boolean;
}

const initialMessages: Message[] = [
  {
    id: 1,
    sender: 'system',
    text: 'Chat iniciado com João Silva (Motorista VAN-001)',
    time: '07:00'
  },
  {
    id: 2,
    sender: 'driver',
    text: 'Bom dia! Saindo agora do ponto inicial 🚐',
    time: '07:02',
    read: true
  },
  {
    id: 3,
    sender: 'user',
    text: 'Bom dia! Estou aguardando no ponto',
    time: '07:03',
    read: true
  },
  {
    id: 4,
    sender: 'driver',
    text: 'Perfeito! Chegarei aí em aproximadamente 8 minutos',
    time: '07:04',
    read: true
  },
  {
    id: 5,
    sender: 'system',
    text: 'A van está a 2.3 km de você',
    time: '07:05'
  }
];

export function ChatScreen({ onNavigate }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: messages.length + 1,
        sender: 'user',
        text: newMessage,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage('');

      // Simulate driver response
      setTimeout(() => {
        const response: Message = {
          id: messages.length + 2,
          sender: 'driver',
          text: 'Entendido! 👍',
          time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          read: true
        };
        setMessages(prev => [...prev, response]);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Avatar className="w-10 h-10 bg-emerald-600">
            <AvatarFallback className="bg-emerald-600 text-white">JS</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-gray-900 dark:text-white">João Silva</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Online</p>
            </div>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            VAN-001
          </Badge>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.sender === 'user' ? 'justify-end' : message.sender === 'system' ? 'justify-center' : 'justify-start'
            }`}
          >
            {message.sender === 'system' ? (
              <div className="bg-gray-200 dark:bg-gray-700 rounded-full px-4 py-2 text-xs text-gray-600 dark:text-gray-400 max-w-xs text-center">
                {message.text}
              </div>
            ) : (
              <div className={`flex gap-2 max-w-xs ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {message.sender === 'driver' && (
                  <Avatar className="w-8 h-8 bg-emerald-600 flex-shrink-0">
                    <AvatarFallback className="bg-emerald-600 text-white text-xs">JS</AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <div
                    className={`rounded-2xl px-4 py-2 ${
                      message.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-none'
                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none shadow-sm'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-1 px-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{message.time}</p>
                    {message.sender === 'user' && (
                      <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                        {message.read ? (
                          <path d="M0 11l2-2 5 5L18 3l2 2L7 18z M11 18l-2-2-2 2 2 2 2-2z" />
                        ) : (
                          <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
                        )}
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="whitespace-nowrap"
            onClick={() => setNewMessage('Estou chegando no ponto')}
          >
            📍 Estou no ponto
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="whitespace-nowrap"
            onClick={() => setNewMessage('Pode me aguardar?')}
          >
            ⏰ Me aguarde
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="whitespace-nowrap"
            onClick={() => setNewMessage('Obrigado!')}
          >
            👍 Obrigado
          </Button>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Smile className="w-5 h-5 text-gray-500" />
          </Button>
          <Button variant="ghost" size="icon">
            <Paperclip className="w-5 h-5 text-gray-500" />
          </Button>
          <Input
            placeholder="Digite uma mensagem..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1"
          />
          <Button 
            size="icon" 
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={handleSend}
          >
            <Send className="w-5 h-5" />
          </Button>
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
            className="flex-col h-auto py-2 px-4 gap-1 text-emerald-600 dark:text-emerald-400"
            onClick={() => onNavigate('chat')}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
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
