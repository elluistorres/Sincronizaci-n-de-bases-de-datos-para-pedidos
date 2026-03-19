//models/index.js
const Estatustlmk = require('./sqlsmodel');

const Estatustlmkw = require('./mysqlwork')

// Sincroniza los modelos con la BD (opcional)
module.exports = {
  Estatustlmk,
  Estatustlmkw
};