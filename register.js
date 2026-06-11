alert("Please Wait! ");
const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
        document.querySelector('input[type="text"]').value;

    const email =
        document.querySelector('input[type="email"]').value;

    const password =
        document.querySelectorAll('input[type="password"]')[0].value;

    const confirmPassword =
        document.querySelectorAll('input[type="password"]')[1].value;

    if(password !== confirmPassword){
        alert("Passwords do not match!");
        return;
    }

    const user = {
        username,
        email,
        password
    };

    localStorage.setItem(email, JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "login.html";

});