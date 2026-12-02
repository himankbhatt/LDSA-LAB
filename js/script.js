

document.addEventListener("DOMContentLoaded", () => {

    // 1. Dynamic Navbar Effect on Scroll (Runs on all pages)
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 30) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // 2. Live Publication Search Filter (Runs on pages/research.html)
    const searchInput = document.getElementById("pubSearch");
    const pubCards = document.querySelectorAll(".pub-card");
    const noResultsMsg = document.getElementById("noResults");

    if (searchInput && pubCards.length > 0) {
        searchInput.addEventListener("input", (event) => {
            const query = event.target.value.toLowerCase().trim();
            let visibleCount = 0;

            pubCards.forEach((card) => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.style.display = "block";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noResultsMsg) {
                noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
            }
        });
    }

    // 3. Contact Form Validation & Live Feedback (Runs on pages/contact.html)
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault(); // Stops page from reloading

            const firstName = document.getElementById("firstName").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!firstName || !email || !message) {
                formStatus.innerHTML = `<div class="alert alert-danger mb-0">Please fill out all required fields.</div>`;
                return;
            }

            // Show confirmation banner and clear the form
            formStatus.innerHTML = `
                <div class="cyber-alert">
                    <strong>Message Received!</strong> Thank you, ${firstName}. Your inquiry has been logged and we will reply to <strong>${email}</strong> shortly.
                </div>
            `;
            contactForm.reset();
        });
    }

});