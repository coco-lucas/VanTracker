export interface User {
  id: string;
  cpf: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'student' | 'driver' | 'admin';
  university: string;
  address?: string;
}

export const mockUsers: User[] = [
  {
    id: '1',
    cpf: '123.456.789-00',
    name: 'João Silva',
    email: 'joao.silva@unifeso.edu.br',
    phone: '+5521987654321',
    password: 'senha123',
    role: 'student',
    university: 'UNIFESO',
    address: 'Rua das Flores, 123 - Teresópolis, RJ'
  },
  {
    id: '2',
    cpf: '987.654.321-00',
    name: 'Maria Santos',
    email: 'maria.santos@unifeso.edu.br',
    phone: '+5521912345678',
    password: 'senha456',
    role: 'student',
    university: 'UNIFESO',
    address: 'Av. Principal, 456 - Teresópolis, RJ'
  },
  {
    id: '3',
    cpf: '456.789.123-00',
    name: 'Pedro Oliveira',
    email: 'pedro.oliveira@unifeso.edu.br',
    phone: '+5521998877665',
    password: 'senha789',
    role: 'driver',
    university: 'UNIFESO',
    address: 'Rua do Motorista, 789 - Teresópolis, RJ'
  },
  {
    id: '4',
    cpf: '321.654.987-00',
    name: 'Ana Costa',
    email: 'ana.costa@unifeso.edu.br',
    phone: '+5521955443322',
    password: 'senha321',
    role: 'student',
    university: 'UNIFESO',
    address: 'Rua da Universidade, 321 - Teresópolis, RJ'
  },
  {
    id: '5',
    cpf: '789.123.456-00',
    name: 'Carlos Ferreira',
    email: 'carlos.ferreira@unifeso.edu.br',
    phone: '+5521966778899',
    password: 'senha654',
    role: 'admin',
    university: 'UNIFESO',
    address: 'Av. Administração, 654 - Teresópolis, RJ'
  }
];

// Função helper para buscar usuário por CPF
export const findUserByCPF = (cpf: string): User | undefined => {
  const cleanCPF = cpf.replace(/\D/g, '');
  return mockUsers.find(user => user.cpf.replace(/\D/g, '') === cleanCPF);
};

// Função helper para validar credenciais
export const validateCredentials = (cpf: string, password: string): User | null => {
  const user = findUserByCPF(cpf);
  if (user && user.password === password) {
    return user;
  }
  return null;
};
