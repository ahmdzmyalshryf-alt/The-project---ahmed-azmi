// Open and close the navigation menu on small screens.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after choosing a section.
mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Update the small cart counter when an item is added.
let cartItems = 0;
const cartCount = document.getElementById("cartCount");

document.querySelectorAll(".add-cart").forEach(function (button) {
    button.addEventListener("click", function () {
        cartItems++;
        cartCount.textContent = cartItems;
    });
});

// This front-end demo confirms the booking form; it does not send data to a server.
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "Thank you! Your booking details are ready. Connect a booking service to receive reservations.";
    bookingForm.reset();
});
