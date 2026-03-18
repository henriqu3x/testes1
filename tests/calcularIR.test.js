const calcularIR = require('../calcularIR.js')

describe('Testes para calcularIR', () => {
  test('Salário isento', () => {
    expect(calcularIR(20000)).toBe(0)
  })

  test('Salário na faixa de 7,5%', () => {
    expect(calcularIR(30000)).toBeCloseTo(30000 * 0.075)
  })

  test('Salário na faixa de 15%', () => {
    expect(calcularIR(40000)).toBeCloseTo(40000 * 0.15)
  })

  test('Salário acima de 55.976,16', () => {
    expect(calcularIR(60000)).toBeCloseTo(60000 * 0.275)
  })
})