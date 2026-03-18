const multiplicar = require('../multiplicar')

test("Testar multiplicação com dois numeros validos", () => {
    expect(multiplicar(2, 6)).toBe(12)
})

test('Testar multiplicação com o primeiro numero invalido', () => {
    expect(multiplicar('', 2)).toBe('o primeiro numero esta invalido')
})

test('Testar multiplicação com o segundo numero invalido', () => {
    expect(multiplicar(1,'')).toBe('o segundo numero esta invalido')
})

test('Testar multiplicação com dois numero invalidos', () => {
    expect(multiplicar('', '')).toBe('Digite numeros validos')
})


