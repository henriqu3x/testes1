const extrairUsuario = (email) => {
  const texto = String(email)
  const indice = texto.indexOf('@')

  if (indice === -1) {
    return texto
  }

  return texto.slice(0, indice)
}

module.exports = extrairUsuario
