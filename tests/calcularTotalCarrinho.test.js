const calcularTotalCarrinho = require('../calcularTotalCarrinho.js')

describe('Testes para calcularTotalCarrinho', () => {
  test('Carrinho com vários itens', () => {
    const itens = [
      { preco: 10, quantidade: 2 },
      { preco: 5, quantidade: 3 }
    ]
    expect(calcularTotalCarrinho(itens)).toBe(35)
  })

  test('Carrinho vazio retorna 0', () => {
    expect(calcularTotalCarrinho([])).toBe(0)
  })

  test('Carrinho com item quantidade zero', () => {
    const itens = [{ preco: 100, quantidade: 0 }]
    expect(calcularTotalCarrinho(itens)).toBe(0)
  })

  test('Carrinho com preço zero', () => {
    const itens = [{ preco: 0, quantidade: 5 }]
    expect(calcularTotalCarrinho(itens)).toBe(0)
  })
})