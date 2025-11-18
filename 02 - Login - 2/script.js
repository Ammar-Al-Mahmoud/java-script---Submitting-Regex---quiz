// Define the regular expressions for password validation
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@%^&*]).{8,}$/;

const myForm = document.getElementById("myForm");
const Name = document.getElementById("name");
const password = document.getElementById("password");
const border1 = document.getElementById("border1");
const border2 = document.getElementById("border2");


const validation = (event) => {
    var NameValue = Name.value.trim();
    var passwordValue = password.value.trim();
    if (NameValue.length < 4) {
        event.preventDefault();
        border1.focus();
        border1.style.borderColor = "#f00";
        return false;
    }
    border1.style.borderColor = "#808080";
    if (!passwordRegex.test(passwordValue)) {
        event.preventDefault();
        border2.focus();
        border2.style.borderColor = "#f00";
        return false;
    }
    border2.style.borderColor = "#808080";
    return true;
}
myForm.onsubmit = validation;