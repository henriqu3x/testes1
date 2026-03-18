const verificarNumPositivo = (num) => {
    num = parseFloat(num)

    if (isNaN(num)) {
        return 'numero invalido'
    } else if (num > 0) {
        return true
    } else if (num === 0) {
        return 'Numero é igual zero'
    } else if (num < 0) {
        return false
    }
    
}

module.exports = verificarNumPositivo