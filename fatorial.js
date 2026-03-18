const fatorial = (n) => {
  const numero = parseInt(n, 10)

  if (numero === 0) {
    return 1
  }

  let resultado = 1
  for (let i = 1; i <= numero; i += 1) {
    resultado *= i
  }

  return resultado
}

module.exports = fatorial
