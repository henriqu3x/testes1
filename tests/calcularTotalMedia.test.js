const calcularMedia = require('../calcularMedia.js')

describe('Testes para calcularMedia', () => {
  test('Notas típicas', () => {
    expect(calcularMedia([7, 8, 9])).toBeCloseTo(8)
  })

  test('Array vazio retorna 0', () => {
    expect(calcularMedia([])).toBe(0)
  })

  test('Notas decimais', () => {
    expect(calcularMedia([7.5, 8.25, 9.75])).toBeCloseTo(8.5)
  })

  test('Notas com zero', () => {
    expect(calcularMedia([0, 5, 10])).toBeCloseTo(5)
  })
})