const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/database');

async function cadastrar(req, res) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome?.trim() || !email?.trim() || !senha) {
      return res.status(400).json({ mensagem: 'Informe nome, e-mail e senha.' });
    }

    if (senha.length < 6) {
      return res.status(400).json({ mensagem: 'A senha deve ter pelo menos 6 caracteres.' });
    }

    const emailNormalizado = email.trim().toLowerCase();
    const existente = await prisma.usuario.findUnique({ where: { email: emailNormalizado } });

    if (existente) {
      return res.status(409).json({ mensagem: 'Este e-mail já está cadastrado.' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await prisma.usuario.create({
      data: { nome: nome.trim(), email: emailNormalizado, senha: senhaHash },
      select: { id: true, nome: true, email: true },
    });

    res.status(201).json({ mensagem: 'Cadastro realizado com sucesso.', usuario });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Não foi possível realizar o cadastro.' });
  }
}

async function entrar(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email?.trim() || !senha) {
      return res.status(400).json({ mensagem: 'Informe e-mail e senha.' });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      return res.status(401).json({ mensagem: 'E-mail ou senha incorretos.' });
    }

    const token = jwt.sign(
      { usuarioId: usuario.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' },
    );

    await prisma.acesso.create({ data: { usuarioId: usuario.id } });

    res.json({
      mensagem: 'Login realizado com sucesso.',
      token,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Não foi possível realizar o login.' });
  }
}

async function verificar(req, res) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.usuarioId },
      select: { id: true, nome: true, email: true },
    });

    if (!usuario) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado.' });
    }

    res.json({ usuario });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Não foi possível verificar a sessão.' });
  }
}

module.exports = { cadastrar, entrar, verificar };
