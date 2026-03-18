const calcularTotalCarrinho = (itens) => {
  if (!Array.isArray(itens) || itens.length === 0) {
    return 0
  }

  return itens.reduce((total, item) => {
    const preco = parseFloat(item.preco)
    const quantidade = parseFloat(item.quantidade)

    if (isNaN(preco) || isNaN(quantidade)) {
      return total
    }

    return total + preco * quantidade
  }, 0)
}

module.exports = calcularTotalCarrinho
