const soma = require('../soma')

test("Testar soma com dois numeros validos", () => {
    expect(soma(2, 2)).toBe(4)
})

test('Testar soma com o primeiro numero invalido', () => {
    expect(soma('', 2)).toBe('o primeiro numero esta invalido')
})

test('Testar soma com o segundo numero invalido', () => {
    expect(soma(1,'')).toBe('o segundo numero esta invalido')
})

test('Testar soma com dois numero invalidos', () => {
    expect(soma('', '')).toBe('Digite numeros validos')
})
