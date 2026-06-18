const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
});

const buttons = document.querySelectorAll(".shop-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        const card = this.closest(".shirt-card");

        const product = {
            name: card.dataset.name,
            price: card.dataset.price,
            image: card.dataset.image
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

         

    });

});

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = document.getElementById("cart-count");

    if(count){
        count.textContent = cart.length;
    }
}

updateCartCount();


AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

document.getElementById("newsletterForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    // Empty check
    if(email === ""){
        alert("Please enter your email address.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    // Success message
    alert("Thank you for subscribing!");

    // Redirect to 404 page
    window.location.href = "404.html";

});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-form form");

    const nameInput = document.querySelector("input[name='name']");
    const emailInput = document.querySelector("input[name='email']");
    const subjectInput = document.querySelector("input[name='subject']");
    const messageInput = document.querySelector("textarea[name='message']");

    // =========================
    // MAP DISPLAY ANIMATION
    // =========================
    const map = document.querySelector(".map-section iframe");

    if (map) {
        setTimeout(() => {
            map.style.opacity = "1";
            map.style.transform = "translateY(0)";
        }, 300);
    }

    // =========================
    // FORM VALIDATION
    // =========================
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Name validation (only letters + space)
        const nameRegex = /^[A-Za-z\s]+$/;

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Subject validation (letters only)
        const subjectRegex = /^[A-Za-z\s]+$/;

        // EMPTY CHECK
        if (!name || !email || !subject || !message) {
            alert("⚠️ Please fill all fields");
            return;
        }

        // NAME CHECK
        if (!nameRegex.test(name)) {
            alert("⚠️ Name should contain only letters");
            return;
        }

        // EMAIL CHECK
        if (!emailRegex.test(email)) {
            alert("⚠️ Enter a valid email address");
            return;
        }

        // SUBJECT CHECK
        if (!subjectRegex.test(subject)) {
            alert("⚠️ Subject should contain only letters");
            return;
        }

        // MESSAGE LENGTH CHECK
        if (message.length < 2) {
            
            return;
        }

        // SUCCESS ACTION
        alert("✅ Message sent successfully!");

        // redirect to 404 page (as requested)
        window.location.href = "404.html";
    });

});