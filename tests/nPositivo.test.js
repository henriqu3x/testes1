const verificarNumPositivo = require('../nPositivo')

test('Verificar se o numero é positivo', () => {
    expect(verificarNumPositivo(1)).toBe(true)
})

test('Verificar se o numero é positivo (false)', () => {
    expect(verificarNumPositivo(-1)).toBe(false)
})

test('Verificar se o numero é positivo (0)', () => {
    expect(verificarNumPositivo(0)).toBe('Numero é igual zero')
})

test('Verificar se o numero é valido', () => {
    expect(verificarNumPositivo('')).toBe('numero invalido')
})