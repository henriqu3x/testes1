const maiorNumero = require('../maiorNumero.js')

test('Encontrar maior número em array normal', () => {
    expect(maiorNumero([1, 5, 3, 9, 2])).toBe(9)
})

test('Array com números negativos', () => {
    expect(maiorNumero([-10, -5, -2])).toBe(-2)
})

test('Array com um único número', () => {
    expect(maiorNumero([7])).toBe(7)
})

test('Array com números iguais', () => {
    expect(maiorNumero([4, 4, 4])).toBe(4)
})

test('Array vazio', () => {
    expect(maiorNumero([])).toBe('Array vazio')
})