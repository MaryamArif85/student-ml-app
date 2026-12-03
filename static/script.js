// script.js - Frontend validation + message
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("predictForm");
    const hoursInput = document.getElementById("hours");
    const message = document.getElementById("message");

    // Show encouragement message based on prediction
    if (message) {
        const resultText = document.querySelector(".result span");
        if (resultText) {
            const marks = parseFloat(resultText.textContent);
            if (marks >= 80) message.textContent = "🌟 Excellent! Keep it up!";
            else if (marks >= 60) message.textContent = "👍 Good! A little more practice for 80+";
            else if (marks >= 40) message.textContent = "📖 Keep studying, you can improve!";
            else message.textContent = "💪 Don't give up, increase study hours!";
        }
    }

    // Validate before submit
    if (form) {
        form.addEventListener("submit", function(e) {
            const hours = parseFloat(hoursInput.value);
            if (isNaN(hours) || hours < 0 || hours > 24) {
                e.preventDefault();
                alert("Please enter study hours between 0 and 24");
            }
        });
    }
});