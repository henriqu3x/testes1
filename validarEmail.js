const validarEmail = (email) => {
    const [antes, depois] = email.split('@')


    if (antes == undefined || depois == undefined) {
        return false
    } 

    if (!(antes.length >= 1)) {
        return false
    }

    if (!(depois.length > 1) || !(depois.includes('.'))) {
        return false
    }

    return true
}

module.exports = validarEmail