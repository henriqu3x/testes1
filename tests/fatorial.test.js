const fatorial = require('../fatorial.js')

test('Fatorial de 5', () => {
    expect(fatorial(5)).toBe(120)
})

test('Fatorial de 3', () => {
    expect(fatorial(3)).toBe(6)
})

test('Fatorial de 1', () => {
    expect(fatorial(1)).toBe(1)
})

test('Fatorial de 0', () => {
    expect(fatorial(0)).toBe(1)
})