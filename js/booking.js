// booking.js

document.addEventListener("DOMContentLoaded", () => {


    const form = document.getElementById("booking-form");
    const submitButton = document.getElementById("submit-btn");
    const dateInput = document.getElementById("date");


    // Set minimum date to today

    if (dateInput) {

        const today = new Date()
            .toISOString()
            .split("T")[0];

        dateInput.setAttribute("min", today);

    }



    // Check if form exists

    if (!form) return;



    // Handle appointment form submission

    form.addEventListener("submit", (event) => {


        event.preventDefault();



        // Save original button content

        const originalButtonContent = submitButton.innerHTML;



        // Loading state

        submitButton.innerHTML = `
            <i class="fa-solid fa-circle-notch fa-spin"></i>
            Processing...
        `;


        submitButton.disabled = true;




        // Simulate sending request

        setTimeout(() => {



            // Reset form

            form.reset();



            // Restore button

            submitButton.innerHTML = originalButtonContent;

            submitButton.disabled = false;




            // Show success message

            if (window.showModal) {


                showModal(
                    "Appointment Requested!",
                    "Thank you for choosing CareClinic. Our front desk will contact you shortly to confirm your appointment time.",
                    true
                );


            }



        }, 1500);



    });



});
