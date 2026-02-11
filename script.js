// Alert Function
function showMessage() {
    alert("Hello! JavaScript is working 🎉");
}

// Theme Toggle
document.getElementById("themeToggle").addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀️ Light Mode";
    } else {
        this.textContent = "🌙 Dark Mode";
    }
});
