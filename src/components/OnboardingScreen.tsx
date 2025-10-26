import { useState } from 'react';
import { Button } from './ui/button';
import { MapPin, Calendar, MessageCircle } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: MapPin,
    title: 'Rastreamento em Tempo Real',
    description: 'Acompanhe a localização da van em tempo real e saiba exatamente quando ela chegará ao seu ponto.',
    color: 'bg-emerald-600'
  },
  {
    icon: Calendar,
    title: 'Reserve Seu Assento',
    description: 'Escolha seu assento favorito e reserve com antecedência para garantir sua vaga na van.',
    color: 'bg-blue-600'
  },
  {
    icon: MessageCircle,
    title: 'Comunique-se Facilmente',
    description: 'Chat direto com o motorista para avisar atrasos, tirar dúvidas ou receber notificações importantes.',
    color: 'bg-purple-600'
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Skip Button */}
      <div className="p-4 flex justify-end">
        <Button variant="ghost" onClick={onComplete} className="text-gray-600 dark:text-gray-400">
          Pular
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        {/* Icon */}
        <div className={`${slide.color} rounded-3xl p-8 mb-8 shadow-2xl transform transition-all duration-500 animate-in fade-in zoom-in`}>
          <Icon className="w-24 h-24 text-white" />
        </div>

        {/* Title & Description */}
        <h2 className="text-center text-gray-900 dark:text-white mb-4 max-w-md">
          {slide.title}
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 max-w-md">
          {slide.description}
        </p>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mb-8">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide 
                ? 'w-8 bg-emerald-600 dark:bg-emerald-400' 
                : 'w-2 bg-gray-300 dark:bg-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="p-6">
        <Button 
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          size="lg"
          onClick={handleNext}
        >
          {currentSlide < slides.length - 1 ? 'Próximo' : 'Começar'}
        </Button>
      </div>
    </div>
  );
}
