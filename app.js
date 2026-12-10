const path = require('path');
const cookieParser = require('cookie-parser');
const express = require('express');
const hbs = require('hbs');
const createError = require('http-errors');
const logger = require('morgan');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

const app = express();

// Views
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views/partials'));

// Middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Arquivos estáticos: de node_modules, só as bibliotecas usadas no navegador
const bibliotecas = {
  bootstrap: 'bootstrap/dist',
  jquery: 'jquery/dist',
  popper: 'popper.js/dist/umd',
};
Object.entries(bibliotecas).forEach(([nome, pasta]) => {
  app.use(`/vendor/${nome}`, express.static(path.join(__dirname, 'node_modules', pasta)));
});
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/', indexRouter);
app.use('/users', usersRouter);

// Rota não encontrada (404)
app.use((req, res, next) => {
  next(createError(404));
});

// Tratamento de erros (o Express exige os quatro parâmetros)
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  // detalhes do erro aparecem apenas em desenvolvimento
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
