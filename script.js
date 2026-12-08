
const passwordInput = document.getElementById("password");
const checkButton = document.getElementById("checkButton");
const toggleButton = document.getElementById("togglePassword");

const strengthText = document.getElementById("strength");
const strengthFill = document.getElementById("strengthFill");

const lengthCheck = document.getElementById("length");
const uppercaseCheck = document.getElementById("uppercase");
const numberCheck = document.getElementById("number");
const specialCheck = document.getElementById("special");

// Parolni tekshirish
checkButton.addEventListener("click", function () {

    const password = passwordInput.value;

    if (password.length === 0) {
        strengthText.textContent = "Avval parol kiriting!";
        strengthFill.style.width = "0%";
        return;
    }

    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    // Talablarni ko'rsatish
    lengthCheck.classList.toggle("valid", hasLength);
    uppercaseCheck.classList.toggle("valid", hasUppercase);
    numberCheck.classList.toggle("valid", hasNumber);
    specialCheck.classList.toggle("valid", hasSpecial);

    // Natijani hisoblash
    let score = 0;

    if (hasLength) score++;
    if (hasUppercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    if (score === 1) {
        strengthText.textContent = "Natija: Zaif";
        strengthFill.style.width = "25%";
        strengthFill.style.background = "#ef4444";
    } 
    else if (score === 2) {
        strengthText.textContent = "Natija: O'rtacha";
        strengthFill.style.width = "50%";
        strengthFill.style.background = "#f59e0b";
    } 
    else if (score === 3) {
        strengthText.textContent = "Natija: Yaxshi";
        strengthFill.style.width = "75%";
        strengthFill.style.background = "#38bdf8";
    } 
    else if (score === 4) {
        strengthText.textContent = "Natija: Kuchli";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "#22c55e";
    } 
    else {
        strengthText.textContent = "Natija: Juda zaif";
        strengthFill.style.width = "10%";
        strengthFill.style.background = "#ef4444";
    }
});

// Parolni ko'rsatish va yashirish
toggleButton.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Yashirish";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Ko'rsatish";
    }

});
