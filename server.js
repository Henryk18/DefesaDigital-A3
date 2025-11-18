const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Data storage (simple JSON file)
const dataFile = path.join(__dirname, 'data', 'denuncias.json');
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/denuncia', (req, res) => {
    res.render('denuncia');
});

app.post('/denuncia', (req, res) => {
    const { nome, email, telefone, descricao, banco, valor } = req.body;
    const denuncia = {
        id: Date.now(),
        nome,
        email,
        telefone,
        descricao,
        banco,
        valor,
        data: new Date().toISOString()
    };

    const denuncias = JSON.parse(fs.readFileSync(dataFile));
    denuncias.push(denuncia);
    fs.writeFileSync(dataFile, JSON.stringify(denuncias, null, 2));

    res.redirect('/denuncia?success=true');
});

app.get('/dicas', (req, res) => {
    res.render('dicas');
});

app.get('/ajuda', (req, res) => {
    res.render('ajuda');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
