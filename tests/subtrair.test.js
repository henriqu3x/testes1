const subtrair = require('../subtrair')

test("Testar subtração com dois numeros validos", () => {
    expect(subtrair(2, 2)).toBe(0)
})

test('Testar subtração com o primeiro numero invalido', () => {
    expect(subtrair('', 2)).toBe('o primeiro numero esta invalido')
})

test('Testar subtração com o segundo numero invalido', () => {
    expect(subtrair(1,'')).toBe('o segundo numero esta invalido')
})

test('Testar subtração com dois numero invalidos', () => {
    expect(subtrair('', '')).toBe('Digite numeros validos')
})


