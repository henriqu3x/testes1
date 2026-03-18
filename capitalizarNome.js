const capitalizarNome = (nomeCompleto) => {
  if (!nomeCompleto) {
    return ''
  }

  return nomeCompleto
    .trim()
    .split(/\s+/)
    .map((parte) => {
      const lower = parte.toLowerCase()
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}

module.exports = capitalizarNome
