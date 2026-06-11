const imageInput = document.getElementById("imageInput");
const filterSelect = document.getElementById("filter");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function createCollage() {

```
const files = imageInput.files;

if (files.length === 0) {
    alert("Please select images.");
    return;
}

const images = [];

for (let file of files) {

    const reader = new FileReader();

    reader.onload = function (e) {

        const img = new Image();

        img.onload = function () {

            images.push(img);

            if (images.length === files.length) {
                drawCollage(images);
            }
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
}
```

}

function drawCollage(images) {

```
const cols = 3;
const size = 250;

const rows = Math.ceil(images.length / cols);

canvas.width = cols * size;
canvas.height = rows * size;

ctx.clearRect(0, 0, canvas.width, canvas.height);

try {
    ctx.filter = filterSelect.value;
} catch {
    ctx.filter = "none";
}

images.forEach((img, index) => {

    const x = (index % cols) * size;
    const y = Math.floor(index / cols) * size;

    ctx.drawImage(img, x, y, size, size);
});

ctx.filter = "none";
```

}

function downloadImage() {

```
const link = document.createElement("a");

link.download = "instagram-collage.png";

link.href = canvas.toDataURL("image/png");

link.click();
```

}

/* Instagram Aesthetic */

function instagramEdit() {

```
filterSelect.value =
    "brightness(110%) contrast(115%) saturate(130%) sepia(10%)";

createCollage();
```

}

/* Luxury Style */

function luxuryEdit() {

```
filterSelect.value =
    "brightness(120%) contrast(130%) saturate(140%)";

createCollage();
```

}

/* Travel Influencer */

function travelEdit() {

```
filterSelect.value =
    "brightness(115%) contrast(120%) saturate(150%)";

createCollage();
```

}

function login() {

    const enteredUsername = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!enteredUsername || !password) {
        alert("Please fill in all fields");
        return;
    }

    // (simple demo login check)
    if (password === "1234") {

        // ✅ SAVE USER SESSION HERE
        sessionStorage.setItem("username", enteredUsername);
        sessionStorage.setItem("loggedIn", "true");

        // redirect to main page
        window.location.href = "index.html";

    } else {
        alert("Wrong password");
    }
}

/* Food Blogger */

function foodEdit() {

```
filterSelect.value =
    "brightness(125%) contrast(110%) saturate(160%)";

createCollage();
```

}

function logout(){

    sessionStorage.clear();

    window.location.href = "login.html";

}

document.getElementById("welcome").innerText =
    "Welcome, " + sessionStorage.getItem("username");


const profilePic =
    document.getElementById("profilePic");

const profilePreview =
    document.getElementById("profilePreview");

if(localStorage.getItem("profilePicture")){
    profilePreview.src =
        localStorage.getItem("profilePicture");
}

const username =
    sessionStorage.getItem("username");

const userKey =
    "user_" + username;
    
profilePic.addEventListener("change", function(){

    const file = this.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

    const imgData = e.target.result;

    profilePreview.src = imgData;

    localStorage.setItem(
        userKey + "_profilePicture",
        imgData
    );
};

    reader.readAsDataURL(file);

});


const username = sessionStorage.getItem("username");
const userKey = "user_" + username;

if(username){
    document.getElementById("welcome")
        .innerText = "Welcome, " + username;
}

function generateAIStyle(){

    const prompt = document
        .getElementById("prompt")
        .value
        .toLowerCase()
        .trim();

    if(imageInput.files.length === 0){
        alert("Please upload image(s) first.");
        return;
    }

    if(prompt.includes("luxury")){

        filterSelect.value =
        "brightness(120%) contrast(130%) saturate(140%)";

    }else if(prompt.includes("travel")){

        filterSelect.value =
        "brightness(115%) contrast(120%) saturate(150%)";

    }else if(prompt.includes("food")){

        filterSelect.value =
        "brightness(125%) contrast(110%) saturate(160%)";

    }else if(
        prompt.includes("instagram") ||
        prompt.includes("aesthetic")
    ){

        filterSelect.value =
        "brightness(110%) contrast(115%) saturate(130%) sepia(10%)";

    }else if(prompt.includes("cinematic")){

        filterSelect.value =
        "contrast(150%) brightness(105%)";

    }else if(prompt.includes("korean")){

        filterSelect.value =
        "brightness(120%) saturate(110%)";

    }else if(prompt.includes("vintage")){

        filterSelect.value =
        "sepia(100%)";

    }else if(prompt.includes("black") ||
             prompt.includes("white")){

        filterSelect.value =
        "grayscale(100%)";

    }else if(prompt.includes("bright")){

        filterSelect.value =
        "brightness(130%)";

    }else if(prompt.includes("dark")){

        filterSelect.value =
        "brightness(80%) contrast(120%)";

    }else if(prompt.includes("cyberpunk")){

        filterSelect.value =
        "contrast(170%) saturate(180%) hue-rotate(240deg)";

    }else if(prompt.includes("anime")){

        filterSelect.value =
        "contrast(140%) saturate(180%) brightness(120%)";

    }else if(prompt.includes("dreamy")){

        filterSelect.value =
        "brightness(120%) saturate(130%)";

    }else if(prompt.includes("night")){

        filterSelect.value =
        "brightness(75%) contrast(130%) saturate(120%)";

    }else if(prompt.includes("summer")){

        filterSelect.value =
        "brightness(120%) saturate(170%)";

    }else if(prompt.includes("winter")){

        filterSelect.value =
        "brightness(105%) saturate(80%)";

    }else{

        alert(
            "Try prompts like:\n\n" +
            "Luxury\n" +
            "Travel\n" +
            "Food\n" +
            "Instagram Aesthetic\n" +
            "Cinematic\n" +
            "Korean Style\n" +
            "Cyberpunk\n" +
            "Anime\n" +
            "Dreamy\n" +
            "Night Mode"
        );
        return;
    }

    createCollage();
}

function setPrompt(text){
    document.getElementById("prompt").value = text;
}

async function generateImage() {

    const prompt =
        document.getElementById("prompt").value;

    if (!prompt) {
        alert("Enter a prompt first.");
        return;
    }

    const resultImage =
        document.getElementById("aiResult");

    resultImage.src = "";

    try {

        const response = await fetch(
            "http://localhost:3000/generate",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body: JSON.stringify({
                    prompt: prompt
                })
            }
        );

        const data =
            await response.json();

        console.log(data);

    } catch (error) {

        console.error(error);

        alert(
            "Failed to generate image."
        );
    }
}

function toggleMenu() {
    document.getElementById("dropdownMenu").classList.toggle("show");
}

document.addEventListener("click", function (e) {
    const menu = document.getElementById("dropdownMenu");
    const btn = document.querySelector(".profile-btn");

    if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove("show");
    }
});

const navAvatar = document.getElementById("navAvatar");

const saved = localStorage.getItem(userKey + "_profilePicture");

if (saved) {
    navAvatar.src = saved;
} else {
    navAvatar.src = "https://via.placeholder.com/40?text=👤";
}

/* WHEN USER UPLOADS PROFILE */
const profilePicInput = document.getElementById("profilePic");

if (profilePicInput) {
    profilePic.addEventListener("change", function () {

    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

    profilePreview.src = e.target.result;

    localStorage.setItem(
        userKey + "_profilePicture",
        e.target.result
    );
};

    reader.readAsDataURL(file);
});
}

function toggleMenu() {
    console.log("MENU CLICKED");
    document.getElementById("dropdownMenu").classList.toggle("show");
}x