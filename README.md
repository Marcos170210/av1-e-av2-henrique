# Nexus IoT

Aplicação full-stack para cadastro, autenticação e gerenciamento de dispositivos IoT por usuário.

## Tecnologias

- Frontend: React, JavaScript, JSX, Vite e CSS próprio
- Backend: Node.js, Express e JWT
- Banco de dados: SQLite
- ORM: Prisma
- Segurança: bcrypt para hash de senhas

## Estrutura

```text
projeto-iot/
├── backend/
│   ├── prisma/schema.prisma
│   ├── src/controllers/
│   ├── src/middleware/
│   ├── src/routes/
│   ├── src/config/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/components/
│   ├── src/services/
│   ├── .env.example
│   └── src/App.jsx
└── README.md
```

## Instalação

Requisitos: Node.js 18 ou superior.

### 1. Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run db
npm start
```

API: `http://localhost:3001/api`

### 2. Frontend

Em outro terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Interface: `http://localhost:5173`

## Configuração

Altere `JWT_SECRET` no `.env` do backend por uma chave secreta. O arquivo `.env` não deve ser enviado ao GitHub.

## Endpoints

### Autenticação

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` — protegida

### Dispositivos

Todas as rotas abaixo são protegidas por `Authorization: Bearer TOKEN`.

- `GET /api/dispositivos`
- `GET /api/dispositivos/:id`
- `POST /api/dispositivos`
- `PUT /api/dispositivos/:id`
- `DELETE /api/dispositivos/:id`

## Testes no Postman

1. Cadastre um usuário em `POST /api/auth/register`.
2. Faça login em `POST /api/auth/login` e copie o token.
3. Em outras requisições, adicione o cabeçalho `Authorization: Bearer SEU_TOKEN`.
4. Teste cadastro, listagem, consulta, edição e exclusão.
5. Teste uma rota protegida sem token para confirmar o bloqueio.

## Persistência

O banco SQLite fica em `backend/prisma/dev.db`. Os dados permanecem armazenados após reiniciar o servidor.
