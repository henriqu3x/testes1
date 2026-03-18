const validarCPF = require('../validarCPF.js')

describe('Testes para validarCPF', () => {
  test('CPF válido', () => {
    expect(validarCPF('52998224725')).toBe(true)
  })

  test('CPF com menos de 11 dígitos', () => {
    expect(validarCPF('123456789')).toBe(false)
  })

  test('CPF com sequência repetida', () => {
    expect(validarCPF('11111111111')).toBe(false)
  })

  test('CPF com dígitos verificadores inválidos', () => {
    expect(validarCPF('52998224724')).toBe(false)
  })
})