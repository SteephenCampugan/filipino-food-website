
// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// CLOSE MENU WHEN A LINK IS CLICKED

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// =========================
// FOOD PROMOTIONAL DETAILS
// =========================

const foodDetails = {

    "Pork Sisig": {
        description:
        "Experience the sizzling goodness of authentic Filipino Pork Sisig! Enjoy flavorful chopped pork mixed with onions, spices, and a refreshing touch of calamansi. A perfect dish for anyone craving a Filipino favorite!"
    },

    "Lumpiang Shanghai": {
        description:
        "Make every occasion more delicious with our crispy and golden Lumpiang Shanghai! Filled with tasty seasoned meat and wrapped in a crunchy golden wrapper. A Filipino favorite you won't want to miss!"
    },

    "Lechon": {
        description:
        "Celebrate the rich taste of Filipino tradition with our delicious Lechon! Enjoy its beautifully roasted skin and flavorful, tender meat. Perfect for celebrations and family gatherings!"
    },

    "Nilagang Baka": {
        description:
        "Warm your heart with a comforting bowl of Nilagang Baka! Enjoy tender beef simmered in a savory broth with fresh vegetables, potatoes, and corn. A satisfying Filipino classic!"
    },

    "Biko": {
        description:
        "Treat yourself to the sweet taste of Filipino tradition with our delicious Biko! Made with sticky rice, creamy coconut milk, and rich brown sugar. The perfect Filipino sweet treat!"
    }

};

// =========================
// SHOW FOOD DETAILS
// =========================

const foodModal = document.getElementById("foodModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

function showFood(foodName) {

    modalTitle.textContent = foodName;

    modalDescription.textContent =
        foodDetails[foodName].description;

    foodModal.classList.add("show");
}

// =========================
// CLOSE MODAL
// =========================

const closeModal = document.getElementById("closeModal");
const modalOkay = document.getElementById("modalOkay");

function hideModal() {
    foodModal.classList.remove("show");
}

closeModal.addEventListener("click", hideModal);
modalOkay.addEventListener("click", hideModal);

// CLOSE WHEN CLICKING OUTSIDE THE MODAL

foodModal.addEventListener("click", function(event) {
    if (event.target === foodModal) {
        hideModal();
    }
});

// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        hideModal();
    }
});
