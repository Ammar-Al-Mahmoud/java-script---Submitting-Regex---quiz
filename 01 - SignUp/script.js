// Define the regular expressions for email and password validation
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@%^&*]).{8,}$/;

const myForm = document.getElementById("myForm");
const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const description = document.getElementById("description");

description.oninput = () => {
    document.getElementById("text-length").textContent =
        description.value.length + " / 200";
}
const validation = (event) => {
    var firstnameValue = firstname.value.trim();
    var lastnameValue = lastname.value.trim();
    var phoneValue = phone.value.trim();
    var emailValue = email.value.trim();
    var passwordValue = password.value.trim();
    var confirmValue = confirm.value.trim();
    var descriptionValue = description.value.trim();
    if (firstnameValue.length < 3) {
        event.preventDefault();
        firstname.focus();
        firstname.style.borderColor = "#f00";
        return false;
    }
    firstname.style.borderColor = "#00bfff";
    if (lastnameValue.length < 3) {
        event.preventDefault();
        lastname.focus();
        lastname.style.borderColor = "#f00";
        return false;
    }
    lastname.style.borderColor = "#00bfff";
    if (phoneValue.length < 13) {
        event.preventDefault();
        phone.focus();
        phone.style.borderColor = "#f00";
        return false;
    }
    phone.style.borderColor = "#00bfff";
    if (!emailRegex.test(emailValue)) {
        event.preventDefault();
        email.focus();
        email.style.borderColor = "#f00";
        return false;
    }
    email.style.borderColor = "#00bfff";
    if (descriptionValue.length < 12) {
        event.preventDefault();
        description.focus();
        description.style.borderColor = "#f00";
        return false;
    }
    description.style.borderColor = "#00bfff";
    if (!passwordRegex.test(passwordValue)) {
        event.preventDefault();
        password.focus();
        password.style.borderColor = "#f00";
        return false;
    }
    password.style.borderColor = "#00bfff";
    if (passwordValue !== confirmValue) {
        event.preventDefault();
        confirm.focus();
        confirm.style.borderColor = "#f00";
        return false;
    }
    confirm.style.borderColor = "#00bfff";
    return true;
}
myForm.onsubmit = validation;
