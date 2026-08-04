// modal.js

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("message-modal");
    const modalCloseBtn = document.getElementById("modal-close");

    const modalTitle = document.getElementById("modal-title");
    const modalMessage = document.getElementById("modal-message");
    const modalIcon = document.getElementById("modal-icon");


    // Check if modal exists
    if (!modal) return;



    // Open modal function
    window.showModal = function(title, message, isSuccess = true) {

        modalTitle.textContent = title;
        modalMessage.textContent = message;


        if (isSuccess) {

            modalIcon.className =
                "mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-500 mb-6 text-3xl";

            modalIcon.innerHTML =
                '<i class="fa-solid fa-check"></i>';


        } else {


            modalIcon.className =
                "mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 text-red-500 mb-6 text-3xl";


            modalIcon.innerHTML =
                '<i class="fa-solid fa-exclamation"></i>';

        }



        // Show modal

        modal.classList.remove("hidden");


        setTimeout(() => {

            modal.classList.remove("opacity-0");


            const modalBox = modal.querySelector("div");

            if (modalBox) {
                modalBox.classList.remove("scale-95");
            }


        }, 10);


    };




    // Close modal function

    window.closeModal = function() {


        modal.classList.add("opacity-0");


        const modalBox = modal.querySelector("div");


        if (modalBox) {

            modalBox.classList.add("scale-95");

        }



        setTimeout(() => {

            modal.classList.add("hidden");

        }, 300);


    };




    // Close button event

    if (modalCloseBtn) {

        modalCloseBtn.addEventListener(
            "click",
            closeModal
        );

    }




    // Close when clicking outside modal

    modal.addEventListener("click", (event) => {


        if (event.target === modal) {

            closeModal();

        }


    });


});
