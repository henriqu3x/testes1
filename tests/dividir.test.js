const dividir = require('../dividir')

test("Testar divisão com dois numeros validos", () => {
    expect(dividir(10, 2)).toBe(5)
})

test('Testar divisão com o primeiro numero invalido', () => {
    expect(dividir('', 2)).toBe('o primeiro numero esta invalido')
})

test('Testar divisão com o segundo numero invalido', () => {
    expect(dividir(1,'')).toBe('o segundo numero esta invalido')
})

test('Testar divisão com dois numero invalidos', () => {
    expect(dividir('', '')).toBe('Digite numeros validos')
})

test('Testar divisão com o segundo numero igual a zero', () => {
    expect(dividir(3,0)).toBe('O segundo numero não pode ser igual a zero')
})
