
        // MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("active");
    const isOpen = navbar.classList.contains("active");
    menuToggle.innerHTML = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});





        // HIRE ME POPUP
const hireButtons = document.querySelectorAll(".open-hire");
const hireModal = document.getElementById("hireModal");
const closeForm = document.getElementById("closeForm");

hireButtons.forEach(button => {
    button.addEventListener("click", function(e) {
        e.preventDefault();
        hireModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// CLOSE BUTTON
closeForm.addEventListener("click", function() {
    hireModal.classList.remove("active");
    document.body.style.overflow = "";
});

// OUTSIDE CLICK
hireModal.addEventListener("click", function(e) {
    if(e.target === hireModal) {
        hireModal.classList.remove("active");
        document.body.style.overflow = "";
    }
});

// ESC KEY
document.addEventListener("keydown", function(e) {
    if(e.key === "Escape") {
        hireModal.classList.remove("active");
        document.body.style.overflow = "";
    }
});





// EMAILJS INITIALIZATION
emailjs.init({
    publicKey: "2-uZP9XvnIRV9d-zU"
});

// HIRE FORM EMAIL SENDING
const hireForm = document.getElementById("hireForm");

hireForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const submitBtn = document.getElementById("hireSubmit");
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    emailjs.sendForm(
        "service_tl98i2n",
        "template_s9ao8xx",
        hireForm
    )

    .then(function(response) {
        alert("Hiring Request Sent Successfully!");
        hireForm.reset();
        hireModal.classList.remove("active");
        document.body.style.overflow = "";

    })

    .catch(function(error) {
        console.log("EmailJS Error:", error);
        alert("Email Send Failed! Check Console.");
    })

    .finally(function() {
        submitBtn.innerText = "Send Hiring Request";
        submitBtn.disabled = false;
    });

});




//message only
emailjs.init({
    publicKey: "2-uZP9XvnIRV9d-zU"
});

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    emailjs.send(
        "service_tl98i2n",
        "template_fsph9jh",
        params
    )
    .then(function() {
        alert("Message sent successfully!");
        document.getElementById("contactForm").reset();
    })
   .catch(function(error) {
    alert("Error: " + error.text);
    console.log("EmailJS Error:", error);
});

});



//scroll icon
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

