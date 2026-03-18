const inverterString = require('../inverterString.js')

test('Inverter uma string normal', () => {
    expect(inverterString('javascript')).toBe('tpircsavaj')
})

test('Inverter palavra simples', () => {
    expect(inverterString('ola')).toBe('alo')
})

test('Inverter string com espaços', () => {
    expect(inverterString('ola mundo')).toBe('odnum alo')
})

test('Inverter string vazia', () => {
    expect(inverterString('')).toBe('')
})