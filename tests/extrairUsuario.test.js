const extrairUsuario = require('../extrairUsuario.js')

describe('Testes para extrairUsuario', () => {
  test('Email com um @', () => {
    expect(extrairUsuario('usuario@email.com')).toBe('usuario')
  })

  test('Email sem @ retorna original', () => {
    expect(extrairUsuario('usuarioemail.com')).toBe('usuarioemail.com')
  })

  test('Email com múltiplos @ considera só o primeiro', () => {
    expect(extrairUsuario('user@teste@dominio.com')).toBe('user')
  })

  test('Email começando com @', () => {
    expect(extrairUsuario('@email.com')).toBe('')
  })
})