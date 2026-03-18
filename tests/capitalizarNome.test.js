const capitalizarNome = require('../capitalizarNome.js')

describe('Testes para capitalizarNome', () => {
  test('Nome simples', () => {
    expect(capitalizarNome('joão')).toBe('João')
  })

  test('Nome completo', () => {
    expect(capitalizarNome('joão silva')).toBe('João Silva')
  })

  test('Nome com letras maiúsculas misturadas', () => {
    expect(capitalizarNome('jOãO sILvA')).toBe('João Silva')
  })

  test('Nome com espaços extras', () => {
    expect(capitalizarNome('  joão   silva  ')).toBe('João Silva')
  })
})