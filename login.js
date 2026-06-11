const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email =
        document.querySelector('input[type="email"]').value;

    const password =
        document.querySelector('input[type="password"]').value;

    const user =
        JSON.parse(localStorage.getItem(email));

    if(!user){
        alert("User not found!");
        return;
    }

    if(user.password !== password){
        alert("Incorrect password!");
        return;
    }

    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("username", user.username);

    alert("Login Successful!");

    window.location.href = "index.html";

});

window.onload = function(){

    document.querySelector('input[type="email"]').value = "";

    document.querySelector('input[type="password"]').value = "";

};

sessionStorage.setItem(
    "username",
    user.username
);