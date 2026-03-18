const precoComDesconto = (preco, desconto) => {
    if (typeof preco !== 'number' || typeof desconto !== 'number') {
        return null
    }
    if (desconto < 0 || desconto > 100) {
        return null
    }
    return preco - (preco * (desconto / 100))
}

module.exports = precoComDesconto
