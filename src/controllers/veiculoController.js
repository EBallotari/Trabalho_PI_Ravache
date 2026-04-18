const VeiculoModel = require('../models/veiculoModel');
const { v4: uuidv4 } = require('uuid');

const PLACA_REGEX = /^[A-Z]{3}-?\d{4}$|^[A-Z]{3}\d[A-Z]\d{2}$/i;
const ANO_MIN = 1950;
const ANO_MAX = new Date().getFullYear() + 1;

const VeiculoController = {
    async listar(req, res) {
        try {
            const veiculos = await VeiculoModel.listarTodos();
            res.json(veiculos);
        } catch (err) {
            console.error('Erro ao listar veículos:', err);
            res.status(500).json({ erro: 'Erro interno ao listar veículos.' });
        }
    },

    async cadastrar(req, res) {
        try {
            const { placa, marca, modelo, ano, categoria, quilometragemAtual } = req.body;

            if (!placa || !marca || !modelo || !ano || !categoria) {
                return res.status(400).json({ erro: 'Todos os campos obrigatórios devem ser preenchidos.' });
            }

            if (!PLACA_REGEX.test(placa)) {
                return res.status(400).json({ erro: 'Formato de placa inválido. Use ABC-1234 ou placa Mercosul.' });
            }

            const anoNum = parseInt(ano);
            if (isNaN(anoNum) || anoNum < ANO_MIN || anoNum > ANO_MAX) {
                return res.status(400).json({ erro: `Ano inválido. Informe entre ${ANO_MIN} e ${ANO_MAX}.` });
            }

            const novoVeiculo = {
                id: uuidv4(),
                placa: placa.toUpperCase(),
                marca,
                modelo,
                ano: anoNum,
                categoria,
                status: 'Disponível',
                quilometragemAtual: parseInt(quilometragemAtual) || 0
            };

            await VeiculoModel.criar(novoVeiculo);
            res.status(201).json({ mensagem: 'Veículo cadastrado com sucesso!', veiculo: novoVeiculo });
        } catch (err) {
            if (err.message && err.message.includes('UNIQUE')) {
                return res.status(409).json({ erro: 'Já existe um veículo com essa placa.' });
            }
            console.error('Erro ao cadastrar veículo:', err);
            res.status(500).json({ erro: 'Erro interno ao cadastrar veículo.' });
        }
    },

    async alterarStatus(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;

            const statusValidos = ['Disponível', 'Em Uso', 'Em Manutenção'];
            if (!statusValidos.includes(status)) {
                return res.status(400).json({ erro: 'Status inválido.' });
            }

            const atualizado = await VeiculoModel.atualizarStatus(id, status);
            if (!atualizado) {
                return res.status(404).json({ erro: 'Veículo não encontrado.' });
            }

            res.json({ mensagem: 'Status atualizado com sucesso!' });
        } catch (err) {
            console.error('Erro ao atualizar status:', err);
            res.status(500).json({ erro: 'Erro interno ao atualizar status.' });
        }
    },

    async deletar(req, res) {
        try {
            const { id } = req.params;
            const deletado = await VeiculoModel.deletar(id);
            if (!deletado) {
                return res.status(404).json({ erro: 'Veículo não encontrado.' });
            }
            res.json({ mensagem: 'Veículo removido com sucesso!' });
        } catch (err) {
            console.error('Erro ao deletar veículo:', err);
            res.status(500).json({ erro: 'Erro interno ao deletar veículo.' });
        }
    }
};

module.exports = VeiculoController;
