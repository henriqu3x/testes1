const contarVogais = require('../contarVogais.js')

test('Verificar quantas vogais tem a string', () => {
    expect(contarVogais('javascript')).toBe(3)
})

test('String sem vogais', () => {
    expect(contarVogais('rhythm')).toBe(0)
})

test('String apenas com vogais', () => {
    expect(contarVogais('aeiou')).toBe(5)
})

test('String vazia', () => {
    expect(contarVogais('')).toBe(0)
})