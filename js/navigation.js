// navigation.js

document.addEventListener("DOMContentLoaded", () => {

    // Mobile menu elements
    const menuButton = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuButton && mobileMenu) {

        const icon = menuButton.querySelector("i");


        // Toggle mobile menu
        menuButton.addEventListener("click", () => {

            mobileMenu.classList.toggle("hidden");


            if (mobileMenu.classList.contains("hidden")) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            } else {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            }

        });



        // Close menu after clicking a link
        const mobileLinks = mobileMenu.querySelectorAll("a");


        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.add("hidden");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

    }



    // Navbar shadow/background change when scrolling

    const navbar = document.getElementById("navbar");


    if (navbar) {

        window.addEventListener("scroll", () => {


            if (window.scrollY > 20) {

                navbar.classList.add(
                    "shadow-md",
                    "bg-white/95",
                    "backdrop-blur-sm"
                );


                navbar.classList.remove("bg-white");


            } else {


                navbar.classList.add("bg-white");


                navbar.classList.remove(
                    "shadow-md",
                    "bg-white/95",
                    "backdrop-blur-sm"
                );


            }


        });

    }


});
