
console.log("Portfolio website loaded successfully!");

document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector("header h1");
    heading.addEventListener("click", () => {
        alert("Welcome to my portfolio!");
    });
});
