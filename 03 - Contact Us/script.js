const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const urlRegex = /^(https?:\/\/)(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\S*)?$/;

const myForm = document.getElementById("myForm");
const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const email = document.getElementById("email");
const website = document.getElementById("website");
const message = document.getElementById("message");

const validation = (event) => {
    var firstnameValue = firstname.value.trim();
    var lastnameValue = lastname.value.trim();
    var emailValue = email.value.trim();
    var websiteValue = website.value.trim();
    var messageValue = message.value.trim();
    if (firstnameValue.length < 3) {
        event.preventDefault();
        firstname.focus();
        firstname.style.setProperty("border-bottom", "1px solid red", "important");
        return false;
    }
    firstname.style.setProperty("border-bottom", "1px solid #808080", "important");
    if (lastnameValue.length < 3) {
        event.preventDefault();
        lastname.focus();
        lastname.style.setProperty("border-bottom", "1px solid red", "important");
        return false;
    }
    lastname.style.setProperty("border-bottom", "1px solid #808080", "important");

    if (!emailRegex.test(emailValue)) {
        event.preventDefault();
        email.focus();
        email.style.setProperty("border-bottom", "1px solid red", "important");
        return false;
    }
    email.style.setProperty("border-bottom", "1px solid #808080", "important");


    if (!urlRegex.test(websiteValue)) {
        event.preventDefault();
        website.focus();
        website.style.setProperty("border-bottom", "1px solid red", "important");
        return false;
    }
    website.style.setProperty("border-bottom", "1px solid #808080", "important");

    if (messageValue.length < 12) {
        event.preventDefault();
        message.focus();
        message.style.setProperty("border-bottom", "1px solid red", "important");
        return false;
    }
    message.style.setProperty("border-bottom", "1px solid #808080", "important");



    return true;
}
myForm.onsubmit = validation;
