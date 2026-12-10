const express = require('express');
const pessoas = require('../data/pessoas');

const router = express.Router();

// Página inicial
router.get('/', (req, res) => {
  res.render('index', { title: 'Pagina Inicial', pessoas });
});

module.exports = router;
