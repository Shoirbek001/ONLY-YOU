
// ===================================
// ONLY YOU - MADE FOR FERUZA
// ===================================

// Maxsus parol
// Bu vaqtinchalik demo parol.
// O'zing istagan parolga almashtir.
const SECRET_PASSWORD = "Feruza2026";

// HTML elementlar
const passwordScreen = document.getElementById("passwordScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");

const passwordInput = document.getElementById("passwordInput");
const loginButton = document.getElementById("loginButton");
const errorMessage = document.getElementById("errorMessage");

const envelope = document.getElementById("envelope");
const continueButton = document.getElementById("continueButton");

// 1. PAROLNI TEKSHIRISH

function checkPassword() {

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === SECRET_PASSWORD) {

        errorMessage.textContent = "";

        passwordScreen.classList.add("hidden");

        envelopeScreen.classList.remove("hidden");

    } else {

        errorMessage.textContent =
            "Parol noto'g'ri, Go'zalim. Yana bir urinib ko'r ❤️";

        passwordInput.value = "";
        passwordInput.focus();

    }
}

loginButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkPassword();
    }

});


// 2. KONVERTNI OCHISH

let envelopeOpened = false;

envelope.addEventListener("click", function() {

    if (envelopeOpened) return;

    envelopeOpened = true;

    envelope.classList.add("opened");

    setTimeout(function() {

        envelopeScreen.classList.add("hidden");

        letterScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1800);

});


// 3. KEYINGI SAHIFA

continueButton.addEventListener("click", function() {

    alert("Feruzam, hali senga atalgan ko'plab syurprizlar bor! ❤️");

});


// 4. UCHIB YURADIGAN YURAKCHALAR

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 6 + 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 11000);

}

setInterval(createHeart, 700);

console.log("ONLY YOU ❤️ - Feruza uchun yaratilgan");
