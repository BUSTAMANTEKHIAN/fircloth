const form = document.getElementById("forgotForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const user =
        JSON.parse(localStorage.getItem(email));

    if(!user){
        alert("Account not found!");
        return;
    }

    user.password = newPassword;

    localStorage.setItem(
        email,
        JSON.stringify(user)
    );

    alert("Password updated successfully!");

    window.location.href = "login.html";

});