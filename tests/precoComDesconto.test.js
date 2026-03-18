const precoComDesconto = require('../precoComDesconto.js')

describe('Testes para precoComDesconto', () => {
  test('Desconto válido', () => {
    expect(precoComDesconto(100, 10)).toBe(90)
  })

  test('Desconto zero', () => {
    expect(precoComDesconto(100, 0)).toBe(100)
  })

  test('Desconto 100%', () => {
    expect(precoComDesconto(100, 100)).toBe(0)
  })

  test('Desconto inválido (negativo)', () => {
    expect(precoComDesconto(100, -5)).toBeNull()
  })

  test('Desconto inválido (acima de 100)', () => {
    expect(precoComDesconto(100, 150)).toBeNull()
  })
})