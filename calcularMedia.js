const calcularMedia = (notas) => {
  if (!Array.isArray(notas) || notas.length === 0) {
    return 0
  }

  const soma = notas.reduce((total, nota) => total + parseFloat(nota), 0)
  return soma / notas.length
}

module.exports = calcularMedia
