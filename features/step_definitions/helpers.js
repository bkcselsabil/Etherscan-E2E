

function checkUsernameLength(username) {

    return username.length <= 30 && username.length >= 5

}

function checkAlphanumeric(username) {
    
    var letterNumber = /^[0-9a-zA-Z]+$/;
    return username.match(letterNumber) != null
}

function checkPasswordLength(password) {
    
    return password.length >= 5
}

function validateEmail(emailAdress) {
    
    let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return emailAdress.match(regexEmail) != null
}

function checkPasswordMatching(password, confirmpass) {
    
    return password == confirmpass
}


module.exports = { checkUsernameLength, checkAlphanumeric, validateEmail, checkPasswordLength, checkPasswordMatching }
