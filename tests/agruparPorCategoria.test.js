const agruparPorCategoria = require('../agruparPorCategoria.js')

describe('Testes para agruparPorCategoria', () => {
  test('Produtos em várias categorias', () => {
    const produtos = [
      { nome: 'Maçã', categoria: 'Fruta' },
      { nome: 'Banana', categoria: 'Fruta' },
      { nome: 'Cenoura', categoria: 'Legume' }
    ]
    expect(agruparPorCategoria(produtos)).toEqual({
      Fruta: ['Maçã', 'Banana'],
      Legume: ['Cenoura']
    })
  })

  test('Array vazio retorna objeto vazio', () => {
    expect(agruparPorCategoria([])).toEqual({})
  })

  test('Produtos todos na mesma categoria', () => {
    const produtos = [
      { nome: 'Alface', categoria: 'Verdura' },
      { nome: 'Couve', categoria: 'Verdura' }
    ]
    expect(agruparPorCategoria(produtos)).toEqual({
      Verdura: ['Alface', 'Couve']
    })
  })

  test('Produtos com categorias diferentes e nomes repetidos', () => {
    const produtos = [
      { nome: 'Maçã', categoria: 'Fruta' },
      { nome: 'Maçã', categoria: 'Legume' }
    ]
    expect(agruparPorCategoria(produtos)).toEqual({
      Fruta: ['Maçã'],
      Legume: ['Maçã']
    })
  })
})