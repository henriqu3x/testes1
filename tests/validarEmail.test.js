const validarEmail = require('../validarEmail.js')

test('Email válido simples', () => {
    expect(validarEmail('teste@email.com')).toBe(true)
})

test('Email sem @', () => {
    expect(validarEmail('testeemail.com')).toBe(false)
})

test('Email com parte antes do @ vazia', () => {
    expect(validarEmail('@email.com')).toBe(false)
})

test('Email com parte depois do @ sem ponto', () => {
    expect(validarEmail('teste@emailcom')).toBe(false)
})
