const maiorNumero = (numeros) => {
  if (!Array.isArray(numeros) || numeros.length === 0) {
    return 'Array vazio'
  }

  return Math.max(...numeros)
}

module.exports = maiorNumero
