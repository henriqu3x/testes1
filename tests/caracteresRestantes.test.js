const caracteresRestantes = require('../caracteresRestantes.js')

describe('Testes para caracteresRestantes', () => {
  test('Texto dentro do limite', () => {
    expect(caracteresRestantes('abc', 5)).toBe(2)
  })

  test('Texto no limite exato', () => {
    expect(caracteresRestantes('abc', 3)).toBe(0)
  })

  test('Texto ultrapassa limite', () => {
    expect(caracteresRestantes('abcdef', 3)).toBe(-3)
  })

  test('Texto vazio', () => {
    expect(caracteresRestantes('', 5)).toBe(5)
  })
})