import { User } from '../data/mockUsers';

// Configuração do Twilio (em produção, use variáveis de ambiente)
const TWILIO_CONFIG = {
  accountSid: process.env.TWILIO_ACCOUNT_SID || 'YOUR_ACCOUNT_SID',
  authToken: process.env.TWILIO_AUTH_TOKEN || 'YOUR_AUTH_TOKEN',
  phoneNumber: process.env.TWILIO_PHONE_NUMBER || '+1234567890'
};

// Interface para resultado do envio de SMS
export interface SMSResult {
  success: boolean;
  message: string;
  messageId?: string;
}

// Função para enviar SMS de boas-vindas ao fazer login
export const sendWelcomeSMS = async (user: User): Promise<SMSResult> => {
  const message = `Olá ${user.name}! Você acabou de fazer login no VanTrack. Bem-vindo(a)!`;

  return sendSMS(user.phone, message);
};

// Função para enviar código OTP via SMS
export const sendOTPSMS = async (phone: string, code: string): Promise<SMSResult> => {
  const message = `Seu código de verificação VanTrack é: ${code}. Válido por 5 minutos.`;

  return sendSMS(phone, message);
};

// Função genérica para enviar SMS via Twilio
export const sendSMS = async (to: string, message: string): Promise<SMSResult> => {
  try {
    // Em ambiente de desenvolvimento, apenas simula o envio
    if (process.env.NODE_ENV === 'development' || !TWILIO_CONFIG.accountSid.startsWith('AC')) {
      console.log('📱 [SMS SIMULADO]');
      console.log(`Para: ${to}`);
      console.log(`Mensagem: ${message}`);
      console.log('---');

      return {
        success: true,
        message: 'SMS enviado com sucesso (modo desenvolvimento)',
        messageId: `mock_${Date.now()}`
      };
    }

    // Em produção, usa a API do Twilio
    const twilio = await import('twilio');
    const client = twilio.default(TWILIO_CONFIG.accountSid, TWILIO_CONFIG.authToken);

    const result = await client.messages.create({
      body: message,
      to: to,
      from: TWILIO_CONFIG.phoneNumber
    });

    return {
      success: true,
      message: 'SMS enviado com sucesso!',
      messageId: result.sid
    };
  } catch (error) {
    console.error('Erro ao enviar SMS:', error);

    return {
      success: false,
      message: `Erro ao enviar SMS: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
    };
  }
};

// Função para enviar notificação de reserva confirmada
export const sendReservationConfirmationSMS = async (user: User, date: string, time: string): Promise<SMSResult> => {
  const message = `VanTrack: Sua reserva para ${date} às ${time} foi confirmada! Tenha uma boa viagem.`;

  return sendSMS(user.phone, message);
};

// Função para enviar notificação de van próxima
export const sendVanApproachingSMS = async (user: User, estimatedTime: number): Promise<SMSResult> => {
  const message = `VanTrack: A van está chegando! Tempo estimado: ${estimatedTime} minutos. Prepare-se!`;

  return sendSMS(user.phone, message);
};

// Função para enviar notificação de atraso
export const sendDelaySMS = async (user: User, delayMinutes: number): Promise<SMSResult> => {
  const message = `VanTrack: Informamos que haverá um atraso de aproximadamente ${delayMinutes} minutos. Pedimos desculpas pelo inconveniente.`;

  return sendSMS(user.phone, message);
};
