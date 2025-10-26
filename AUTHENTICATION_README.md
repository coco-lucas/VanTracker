# Sistema de Autenticação e SMS - VanTrack

Este documento explica como usar o sistema de autenticação e notificações SMS implementado no VanTrack.

## Usuários Mock Disponíveis

O sistema possui 5 usuários pré-configurados para teste:

### Estudantes

1. **João Silva**
   - CPF: `123.456.789-00`
   - Senha: `senha123`
   - Telefone: +5521987654321
   - Email: joao.silva@unifeso.edu.br

2. **Maria Santos**
   - CPF: `987.654.321-00`
   - Senha: `senha456`
   - Telefone: +5521912345678
   - Email: maria.santos@unifeso.edu.br

3. **Ana Costa**
   - CPF: `321.654.987-00`
   - Senha: `senha321`
   - Telefone: +5521955443322
   - Email: ana.costa@unifeso.edu.br

### Motorista

4. **Pedro Oliveira**
   - CPF: `456.789.123-00`
   - Senha: `senha789`
   - Telefone: +5521998877665
   - Email: pedro.oliveira@unifeso.edu.br
   - Role: driver

### Administrador

5. **Carlos Ferreira**
   - CPF: `789.123.456-00`
   - Senha: `senha654`
   - Telefone: +5521966778899
   - Email: carlos.ferreira@unifeso.edu.br
   - Role: admin

## Métodos de Login

### 1. Login com Senha

1. Acesse a aba "Senha" na tela de login
2. Digite o CPF (será formatado automaticamente)
3. Digite a senha
4. Clique em "Entrar"
5. Ao fazer login com sucesso, você receberá:
   - Uma notificação de sucesso na tela
   - Um SMS de boas-vindas no telefone cadastrado

### 2. Login com SMS (OTP)

1. Acesse a aba "SMS" na tela de login
2. Digite o CPF (será formatado automaticamente)
3. Clique em "Enviar código SMS"
4. Um código de 6 dígitos será:
   - Enviado para o telefone cadastrado
   - Exibido no console do navegador (modo desenvolvimento)
5. Digite o código recebido no campo "Código de verificação"
6. Clique em "Verificar e Entrar"
7. Ao fazer login com sucesso, você receberá um SMS de boas-vindas

## Funcionalidades SMS

### SMS de Boas-vindas
Enviado automaticamente após login bem-sucedido.

Exemplo:
```
Olá João Silva! Você acabou de fazer login no VanTrack. Bem-vindo(a)!
```

### SMS com Código OTP
Enviado ao solicitar login via SMS.

Exemplo:
```
Seu código de verificação VanTrack é: 123456. Válido por 5 minutos.
```

### Outras Notificações SMS Disponíveis

O serviço de SMS também inclui funções para:

- **Confirmação de Reserva**: Notifica quando uma reserva é confirmada
- **Van Aproximando**: Alerta quando a van está próxima
- **Notificação de Atraso**: Informa sobre atrasos no serviço

## Configuração do Twilio

### Modo Desenvolvimento

Por padrão, o sistema opera em modo desenvolvimento e **simula** o envio de SMS. As mensagens são exibidas apenas no console do navegador.

### Modo Produção

Para usar o Twilio em produção:

1. Crie uma conta em [https://www.twilio.com/](https://www.twilio.com/)
2. Obtenha suas credenciais:
   - Account SID
   - Auth Token
   - Número de telefone Twilio
3. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
4. Preencha as variáveis de ambiente no arquivo `.env`:
   ```env
   TWILIO_ACCOUNT_SID=seu_account_sid_aqui
   TWILIO_AUTH_TOKEN=seu_auth_token_aqui
   TWILIO_PHONE_NUMBER=seu_numero_twilio_aqui
   NODE_ENV=production
   ```

## Estrutura de Arquivos

```
src/
├── data/
│   └── mockUsers.ts          # Dados dos usuários mock
├── services/
│   ├── authService.ts        # Serviço de autenticação
│   └── smsService.ts         # Serviço de envio de SMS
└── components/
    └── LoginScreen.tsx       # Tela de login atualizada
```

## Segurança

### Armazenamento de OTP
- Os códigos OTP são armazenados temporariamente em memória (Map)
- Expiram após 5 minutos
- São removidos após uso bem-sucedido

### Senhas
⚠️ **ATENÇÃO**: As senhas estão em texto plano apenas para demonstração.
Em produção, use:
- Hash de senhas (bcrypt, argon2)
- HTTPS para todas as comunicações
- Tokens JWT para sessões
- Variáveis de ambiente para credenciais sensíveis

## Testando o Sistema

### 1. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```

### 2. Testar Login com Senha
1. Use qualquer CPF e senha dos usuários mock acima
2. Observe a mensagem de sucesso
3. Verifique o console para ver a simulação do SMS

### 3. Testar Login com OTP
1. Digite um CPF válido
2. Clique em "Enviar código SMS"
3. Copie o código exibido no console do navegador
4. Cole no campo de verificação
5. Clique em "Verificar e Entrar"

## Logs de Desenvolvimento

Todas as mensagens SMS em modo desenvolvimento são exibidas no console do navegador com o formato:

```
📱 [SMS SIMULADO]
Para: +5521987654321
Mensagem: Olá João Silva! Você acabou de fazer login no VanTrack. Bem-vindo(a)!
---
```

## Próximos Passos

Para melhorar o sistema:

1. Implementar rate limiting para prevenir spam de SMS
2. Adicionar autenticação de dois fatores (2FA)
3. Implementar recuperação de senha via SMS
4. Adicionar logs de auditoria
5. Implementar refresh tokens
6. Adicionar validação de número de telefone
7. Criar interface de administração para gerenciar usuários
