const subtrair = (n1, n2) => {
    n1 = parseFloat(n1)
    n2 = parseFloat(n2)

    if (!isNaN(n1) && !isNaN(n2)) {
        return n1-n2
    } else if (isNaN(n1) && !isNaN(n2)) {
        return 'o primeiro numero esta invalido'
    } else if (!isNaN(n1) && isNaN(n2)) {
        return 'o segundo numero esta invalido'
    } else {
        return 'Digite numeros validos'
    }
}

module.exports = subtrair