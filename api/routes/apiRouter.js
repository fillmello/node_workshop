module.exports = (express, produtos) => {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.send('RAIZ DA API - Nada a ser visto aqui');
    });

    router.get('/produtos', (req, res) => {
        res.json(produtos);
    });

    return router;
};
