// Dark Mode

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.textContent = "☀️";
    } else {
        darkModeBtn.textContent = "🌙";
    }

});


// Contact Button

function showMessage() {

    const message = document.getElementById("message");

    message.textContent =
        "Thank you for visiting my portfolio! Have a great day 😊";

}


// Welcome Message

window.addEventListener("load", function () {

    console.log("Welcome to Sana's Portfolio!");

});