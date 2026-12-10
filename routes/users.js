const express = require('express');

const router = express.Router();

// Lista de usuários
router.get('/', (req, res) => {
  res.send('respond with a resource');
});

module.exports = router;
