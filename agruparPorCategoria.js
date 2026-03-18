const agruparPorCategoria = (produtos) => {
  if (!Array.isArray(produtos) || produtos.length === 0) {
    return {}
  }

  return produtos.reduce((acc, item) => {
    const categoria = item.categoria
    const nome = item.nome

    if (!acc[categoria]) {
      acc[categoria] = []
    }

    acc[categoria].push(nome)
    return acc
  }, {})
}

module.exports = agruparPorCategoria
