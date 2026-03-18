const verificarParImpar = (num) => {
    num = parseFloat(num)


    if (isNaN(num)) {
        return 'numero invalido'
    } else if (!(Number.isInteger(num))) {
        return 'Insira um numero inteiro'
    } else if(num % 2 === 0) {
        return true
    } {
        return false
    }
}

module.exports = verificarParImpar