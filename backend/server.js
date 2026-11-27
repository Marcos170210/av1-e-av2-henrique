require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const dispositivoRoutes = require('./src/routes/dispositivoRoutes');

const app = express();
const origensPermitidas = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origem) => origem.trim())
  .filter(Boolean);

app.use(cors({ origin: origensPermitidas }));
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ mensagem: 'API IoT funcionando.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/dispositivos', dispositivoRoutes);

app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada.' });
});

app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(500).json({ mensagem: 'Erro interno do servidor.' });
});

const porta = process.env.PORT || 3001;
app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});
