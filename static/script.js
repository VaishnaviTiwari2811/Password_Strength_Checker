// script.js
document.addEventListener("DOMContentLoaded", function () {
    const passwordInput = document.querySelector('input[type="password"]');
    const usernameInput = document.querySelector('#username');
    const loginButton = document.querySelector('button');

    passwordInput.addEventListener("input", function () {
        const password = passwordInput.value;
        const suggestions = getSuggestions(password);
        console.log(suggestions);

        if (suggestions.length > 0) {
            console.log("Suggestions:", suggestions.join(", "));
        }
    });

    loginButton.addEventListener("click", function (event) {
        event.preventDefault(); // stop form submission

        const password = passwordInput.value;
        const username = usernameInput.value;

        fetch("/check_strength", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        })
        .then(res => res.json())
        .then(data => {
              showPasswordWarning(data.strength, data.suggestions);
         })

        .catch(err => console.error(err));
    });

   function showPasswordWarning(strength, suggestions) {
    const warningBox = document.getElementById("password-warning");
    warningBox.innerHTML = `<strong>Password Strength:</strong> ${strength}<br><strong>Suggestions:</strong><br>${suggestions.join("<br>")}`;
    warningBox.style.display = "block";
    }


function getSuggestions(password) {
        const suggestions = [];
        if (password.length < 8) suggestions.push("Make it at least 8 characters long");
        if (!/[a-z]/.test(password)) suggestions.push("Add lowercase letters");
        if (!/[A-Z]/.test(password)) suggestions.push("Add uppercase letters");
        if (!/[0-9]/.test(password)) suggestions.push("Add numbers");
        if (!/[^A-Za-z0-9]/.test(password)) suggestions.push("Add special characters (!@#$%)");
        return suggestions;
    }
});
