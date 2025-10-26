import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import unifesoLogo from 'figma:asset/ba7a4facd8d18701c8276f447ff5e51779208967.png';
import { loginWithPassword, generateOTPForUser, verifyOTP, setCurrentUser } from '../services/authService';
import { sendWelcomeSMS, sendOTPSMS } from '../services/smsService';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);
  const [isLoadingSMS, setIsLoadingSMS] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
  };

  const handlePasswordLogin = async () => {
    if (!cpf || !password) {
      toast.error('Por favor, preencha CPF e senha');
      return;
    }

    setIsLoadingPassword(true);

    try {
      const result = loginWithPassword(cpf, password);

      if (result.success && result.user) {
        toast.success(result.message);
        setCurrentUser(result.user);

        // Envia SMS de boas-vindas
        await sendWelcomeSMS(result.user);

        // Aguarda um pouco para mostrar o toast antes de fazer login
        setTimeout(() => {
          onLogin();
        }, 500);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Erro ao fazer login. Tente novamente.');
      console.error('Login error:', error);
    } finally {
      setIsLoadingPassword(false);
    }
  };

  const handleSendOTP = async () => {
    if (!cpf) {
      toast.error('Por favor, preencha o CPF');
      return;
    }

    setIsLoadingSMS(true);

    try {
      const result = generateOTPForUser(cpf);

      if (result.success && result.code) {
        toast.success('Código SMS enviado!');

        // Em desenvolvimento, mostra o código no console
        console.log(`Código OTP gerado: ${result.code}`);

        // Envia o SMS com o código
        const user = await import('../data/mockUsers').then(m => m.findUserByCPF(cpf));
        if (user) {
          await sendOTPSMS(user.phone, result.code);
        }

        setOtpSent(true);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Erro ao enviar código. Tente novamente.');
      console.error('OTP error:', error);
    } finally {
      setIsLoadingSMS(false);
    }
  };

  const handleOTPLogin = async () => {
    if (!cpf || !otp) {
      toast.error('Por favor, preencha CPF e código de verificação');
      return;
    }

    setIsLoadingSMS(true);

    try {
      const result = verifyOTP(cpf, otp);

      if (result.success && result.user) {
        toast.success(result.message);
        setCurrentUser(result.user);

        // Envia SMS de boas-vindas
        await sendWelcomeSMS(result.user);

        // Aguarda um pouco para mostrar o toast antes de fazer login
        setTimeout(() => {
          onLogin();
        }, 500);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Erro ao verificar código. Tente novamente.');
      console.error('OTP verification error:', error);
    } finally {
      setIsLoadingSMS(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-emerald-600 rounded-3xl p-4 shadow-lg">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
          </div>
          <h1 className="text-emerald-600 dark:text-emerald-400">VanTrack</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Seu transporte universitário inteligente
          </p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Bem-vindo!</CardTitle>
            <CardDescription>Entre com seu CPF para continuar</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="password" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="password">Senha</TabsTrigger>
                <TabsTrigger value="sms">SMS</TabsTrigger>
              </TabsList>

              <TabsContent value="password" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cpf">CPF</Label>
                  <Input
                    id="cpf"
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChange={handleCPFChange}
                    maxLength={14}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  size="lg"
                  onClick={handlePasswordLogin}
                  disabled={isLoadingPassword}
                >
                  {isLoadingPassword ? 'Entrando...' : 'Entrar'}
                </Button>
              </TabsContent>

              <TabsContent value="sms" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cpf-sms">CPF</Label>
                  <Input
                    id="cpf-sms"
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChange={handleCPFChange}
                    maxLength={14}
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                  onClick={handleSendOTP}
                  disabled={isLoadingSMS}
                >
                  {isLoadingSMS ? 'Enviando...' : 'Enviar código SMS'}
                </Button>
                <div className="space-y-2">
                  <Label htmlFor="otp">Código de verificação</Label>
                  <Input
                    id="otp"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                  />
                </div>
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  size="lg"
                  onClick={handleOTPLogin}
                  disabled={isLoadingSMS || !otpSent}
                >
                  {isLoadingSMS ? 'Verificando...' : 'Verificar e Entrar'}
                </Button>
                {!otpSent && (
                  <p className="text-xs text-gray-500 text-center">
                    Envie o código SMS primeiro
                  </p>
                )}
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center space-y-2">
              <button className="text-sm text-emerald-600 hover:underline dark:text-emerald-400">
                Esqueceu sua senha?
              </button>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Não tem conta?{' '}
                <button className="text-emerald-600 hover:underline dark:text-emerald-400">
                  Cadastre-se aqui
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Partner Logo */}
        <div className="flex justify-center opacity-50">
          <img src={unifesoLogo} alt="Unifeso" className="h-12 object-contain" />
        </div>
      </div>
    </div>
  );
}
