const caracteresRestantes = (texto, limite) => {
  const tamanho = String(texto).length
  return limite - tamanho
}

module.exports = caracteresRestantes
