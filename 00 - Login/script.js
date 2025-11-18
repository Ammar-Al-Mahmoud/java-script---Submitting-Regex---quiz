// Define the regular expressions for password validation
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@%^&*]).{8,}$/;

const myForm = document.getElementById("myForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
// trim لحذف الفرغات
const validation = (event) => {
    var usernameValue = username.value.trim();
    var passwordValue = password.value.trim();
    if (usernameValue.length < 3) {
        event.preventDefault();
        username.focus();
        username.style.borderColor = "#f00";
        return false;
    }
    username.style.borderColor = "#25be25";
    if (!passwordRegex.test(passwordValue)) {
        event.preventDefault();
        password.focus();
        password.style.borderColor = "#f00";
        return false;

    }
    password.style.borderColor = "#25be25";

    return true;
}
myForm.onsubmit = validation;