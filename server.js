const express = require('express');
const cors = require('cors');
const path = require('path');
const veiculoRoutes = require('./src/routes/veiculoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/veiculos', veiculoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
