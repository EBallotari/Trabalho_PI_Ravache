const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

let dbInstance = null;

async function connectDB() {
    if (dbInstance) return dbInstance;

    dbInstance = await open({
        filename: './banco_de_dados.sqlite',
        driver: sqlite3.Database
    });

    await dbInstance.exec(`
        CREATE TABLE IF NOT EXISTS veiculos (
            id TEXT PRIMARY KEY,
            placa TEXT UNIQUE,
            marca TEXT,
            modelo TEXT,
            ano INTEGER,
            categoria TEXT,
            status TEXT DEFAULT 'Disponível',
            quilometragemAtual INTEGER DEFAULT 0
        )
    `);

    return dbInstance;
}

module.exports = connectDB;
