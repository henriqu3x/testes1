const contarVogais = (texto) => {
  const matches = String(texto).match(/[aeiou]/gi)
  return matches ? matches.length : 0
}

module.exports = contarVogais
