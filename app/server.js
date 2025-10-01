const express = require('express');
const morgan = require ('morgan');
const app = express();
const PORT = 3000;

// app.use(morgan('dev'))

app.use((req, res, next) => {
    console.log('Chegou requisição', new Date().toLocaleDateString(),
        req.method, req.path) 
    next()
})


// Array de produtos
const produtos = [
    { id: 1, nome: 'Notebook', preco: 2500.99, categoria: 'Eletrônicos' },
    { id: 2, nome: 'Mouse', preco: 45.50, categoria: 'Periféricos' },
    { id: 3, nome: 'Teclado', preco: 120.00, categoria: 'Periféricos' },
    { id: 4, nome: 'Monitor', preco: 899.99, categoria: 'Eletrônicos' },
    { id: 5, nome: 'Cadeira Gamer', preco: 1200.00, categoria: 'Móveis' }
];

const createApiRouter = require('../api/routes/apiRouter.js');
const apiRouter = createApiRouter(express, produtos);
app.use('/api', apiRouter);


app.use('/', express.static('public'));

app.use((req,res) => {
    res.send("404 - Not Found")
})


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})