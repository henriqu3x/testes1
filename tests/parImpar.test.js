const verificarParImpar = require('../parImpar')

test('Verificar se o numero é par', () => {
    expect(verificarParImpar(4)).toBe(true)
})

test('Verificar se o numero é Impar', () => {
    expect(verificarParImpar(5)).toBe(false)
})

test('Verificar se o numero é valido', () => {
    expect(verificarParImpar('')).toBe('numero invalido')
})

test('Verificar se o numero é valido com letra', () => {
    expect(verificarParImpar('a')).toBe('numero invalido')
})

test('Verificar se o numero é inteiro', () => {
    expect(verificarParImpar(2.5)).toBe('Insira um numero inteiro')
})