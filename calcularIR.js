const calcularIR = (salarioAnual) => {
  const salario = parseFloat(salarioAnual)

  if (isNaN(salario)) {
    return 'salario invalido'
  }

  if (salario <= 22847.76) {
    return 0
  }

  if (salario <= 33919.8) {
    return salario * 0.075
  }

  if (salario <= 45012.6) {
    return salario * 0.15
  }

  if (salario <= 55976.16) {
    return salario * 0.225
  }

  return salario * 0.275
}

module.exports = calcularIR
