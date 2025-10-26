import { User, validateCredentials, findUserByCPF } from '../data/mockUsers';

// Simulação de armazenamento de OTP (em produção, use Redis ou similar)
const otpStorage = new Map<string, { code: string; expiresAt: number }>();

export interface LoginResult {
  success: boolean;
  user?: User;
  message: string;
}

export interface OTPResult {
  success: boolean;
  message: string;
  code?: string; // Apenas para desenvolvimento/demo
}

// Gera um código OTP de 6 dígitos
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Autentica com CPF e senha
export const loginWithPassword = (cpf: string, password: string): LoginResult => {
  const user = validateCredentials(cpf, password);

  if (user) {
    return {
      success: true,
      user,
      message: 'Login realizado com sucesso!'
    };
  }

  return {
    success: false,
    message: 'CPF ou senha inválidos.'
  };
};

// Gera e armazena OTP para o usuário
export const generateOTPForUser = (cpf: string): OTPResult => {
  const user = findUserByCPF(cpf);

  if (!user) {
    return {
      success: false,
      message: 'CPF não encontrado.'
    };
  }

  const code = generateOTP();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutos

  otpStorage.set(cpf.replace(/\D/g, ''), { code, expiresAt });

  return {
    success: true,
    message: 'Código OTP gerado com sucesso!',
    code // Em produção, não retornar o código
  };
};

// Verifica o OTP fornecido pelo usuário
export const verifyOTP = (cpf: string, code: string): LoginResult => {
  const cleanCPF = cpf.replace(/\D/g, '');
  const storedOTP = otpStorage.get(cleanCPF);

  if (!storedOTP) {
    return {
      success: false,
      message: 'Código OTP não encontrado. Solicite um novo código.'
    };
  }

  if (Date.now() > storedOTP.expiresAt) {
    otpStorage.delete(cleanCPF);
    return {
      success: false,
      message: 'Código OTP expirado. Solicite um novo código.'
    };
  }

  if (storedOTP.code !== code) {
    return {
      success: false,
      message: 'Código OTP inválido.'
    };
  }

  // OTP válido, limpa do storage e retorna o usuário
  otpStorage.delete(cleanCPF);
  const user = findUserByCPF(cpf);

  if (user) {
    return {
      success: true,
      user,
      message: 'Login realizado com sucesso!'
    };
  }

  return {
    success: false,
    message: 'Erro ao autenticar usuário.'
  };
};

// Obtém o usuário atualmente logado (armazenado no localStorage)
export const getCurrentUser = (): User | null => {
  const userJson = localStorage.getItem('currentUser');
  if (userJson) {
    try {
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  }
  return null;
};

// Armazena o usuário logado
export const setCurrentUser = (user: User): void => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

// Remove o usuário logado
export const logout = (): void => {
  localStorage.removeItem('currentUser');
};
