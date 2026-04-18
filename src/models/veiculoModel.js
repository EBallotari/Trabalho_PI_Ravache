const connectDB = require('../config/db');

const VeiculoModel = {
    async listarTodos() {
        const db = await connectDB();
        return await db.all('SELECT * FROM veiculos ORDER BY rowid DESC');
    },

    async criar(veiculo) {
        const db = await connectDB();
        await db.run(`
            INSERT INTO veiculos (id, placa, marca, modelo, ano, categoria, status, quilometragemAtual)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [veiculo.id, veiculo.placa, veiculo.marca, veiculo.modelo, veiculo.ano, veiculo.categoria, veiculo.status, veiculo.quilometragemAtual]);
        return veiculo;
    },

    async atualizarStatus(id, novoStatus) {
        const db = await connectDB();
        const result = await db.run('UPDATE veiculos SET status = ? WHERE id = ?', [novoStatus, id]);
        return result.changes > 0;
    },

    async atualizar(id, dados) {
        const db = await connectDB();
        const { placa, marca, modelo, ano, categoria, quilometragemAtual } = dados;
        const result = await db.run(`
            UPDATE veiculos SET placa = ?, marca = ?, modelo = ?, ano = ?, categoria = ?, quilometragemAtual = ?
            WHERE id = ?
        `, [placa, marca, modelo, ano, categoria, quilometragemAtual, id]);
        return result.changes > 0;
    },

    async deletar(id) {
        const db = await connectDB();
        const result = await db.run('DELETE FROM veiculos WHERE id = ?', [id]);
        return result.changes > 0;
    }
};

module.exports = VeiculoModel;
