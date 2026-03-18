const validarCPF = (cpf) => {
    if (typeof cpf !== 'string') {
        return false
    }

    const somenteDigitos = cpf.replace(/\D/g, '')
    if (somenteDigitos.length !== 11) {
        return false
    }

    if (/^(\d)\1{10}$/.test(somenteDigitos)) {
        return false
    }

    const calcularDigito = (base) => {
        let soma = 0
        for (let i = 0; i < base.length; i++) {
            soma += parseInt(base[i], 10) * (base.length + 1 - i)
        }
        const resto = soma % 11
        return resto < 2 ? 0 : 11 - resto
    }

    const noveDigitos = somenteDigitos.slice(0, 9)
    const digito1 = calcularDigito(noveDigitos)
    const dezDigitos = noveDigitos + digito1
    const digito2 = calcularDigito(dezDigitos)

    const verificador = somenteDigitos.slice(9)
    return verificador === `${digito1}${digito2}`
}

module.exports = validarCPF
