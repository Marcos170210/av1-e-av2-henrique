const prisma = require('../config/database');

function validarDados(dados, requerTodos = true) {
  const campos = ['nome', 'tipo', 'placa', 'pino'];
  if (requerTodos) {
    for (const campo of campos) {
      if (!dados[campo]?.toString().trim()) return `O campo ${campo} é obrigatório.`;
    }
  }

  if (dados.intensidade !== undefined) {
    const valor = Number(dados.intensidade);
    if (!Number.isInteger(valor) || valor < 0 || valor > 100) {
      return 'A intensidade deve ser um número inteiro entre 0 e 100.';
    }
  }

  if (dados.status && !['online', 'offline'].includes(dados.status)) {
    return 'O status deve ser online ou offline.';
  }

  return null;
}

async function listar(req, res) {
  try {
    const dispositivos = await prisma.dispositivo.findMany({
      where: { usuarioId: req.usuarioId },
      orderBy: { id: 'desc' },
    });
    res.json(dispositivos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Não foi possível listar os dispositivos.' });
  }
}

async function buscarPorId(req, res) {
  try {
    const dispositivo = await prisma.dispositivo.findFirst({
      where: { id: Number(req.params.id), usuarioId: req.usuarioId },
    });

    if (!dispositivo) {
      return res.status(404).json({ mensagem: 'Dispositivo não encontrado.' });
    }

    res.json(dispositivo);
  } catch (erro) {
    res.status(400).json({ mensagem: 'Identificador inválido.' });
  }
}

async function criar(req, res) {
  try {
    const erroValidacao = validarDados(req.body);
    if (erroValidacao) return res.status(400).json({ mensagem: erroValidacao });

    const dispositivo = await prisma.dispositivo.create({
      data: {
        nome: req.body.nome.trim(),
        tipo: req.body.tipo.trim(),
        placa: req.body.placa.trim(),
        pino: req.body.pino.trim(),
        status: req.body.status || 'offline',
        intensidade: req.body.intensidade === undefined ? 0 : Number(req.body.intensidade),
        usuarioId: req.usuarioId,
      },
    });

    res.status(201).json({ mensagem: 'Dispositivo cadastrado com sucesso.', dispositivo });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: 'Não foi possível cadastrar o dispositivo.' });
  }
}

async function atualizar(req, res) {
  try {
    const existente = await prisma.dispositivo.findFirst({
      where: { id: Number(req.params.id), usuarioId: req.usuarioId },
    });

    if (!existente) {
      return res.status(404).json({ mensagem: 'Dispositivo não encontrado.' });
    }

    const dados = { ...existente, ...req.body };
    const erroValidacao = validarDados(dados);
    if (erroValidacao) return res.status(400).json({ mensagem: erroValidacao });

    const dispositivo = await prisma.dispositivo.update({
      where: { id: existente.id },
      data: {
        nome: dados.nome.trim(),
        tipo: dados.tipo.trim(),
        placa: dados.placa.trim(),
        pino: dados.pino.trim(),
        status: dados.status,
        intensidade: Number(dados.intensidade),
      },
    });

    res.json({ mensagem: 'Dispositivo atualizado com sucesso.', dispositivo });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Não foi possível atualizar o dispositivo.' });
  }
}

async function remover(req, res) {
  try {
    const existente = await prisma.dispositivo.findFirst({
      where: { id: Number(req.params.id), usuarioId: req.usuarioId },
    });

    if (!existente) {
      return res.status(404).json({ mensagem: 'Dispositivo não encontrado.' });
    }

    await prisma.dispositivo.delete({ where: { id: existente.id } });
    res.json({ mensagem: 'Dispositivo excluído com sucesso.' });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Não foi possível excluir o dispositivo.' });
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
