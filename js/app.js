// app.js

document.addEventListener("DOMContentLoaded", () => {


    // Set current year in footer

    const yearElement = document.getElementById("currentYear");


    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }



    // Add any future global website functions here

});
