/* ==============================
   1. Header Mobile Nav Toggler
   ============================== */
const navTogglerBtn = document.querySelector(".nav-toggler");
const header = document.querySelector(".header");

if (navTogglerBtn && header) {
    navTogglerBtn.addEventListener("click", () => {
        header.classList.toggle("open");
        navTogglerBtn.classList.toggle("open");
    });
}

/* ==============================
   2. Multi-Page Navigation Highlight
   ============================== */
function setActiveNavLink() {
    let currentPath = window.location.pathname.split("/").pop();
    if (currentPath === "") {
        currentPath = "index.html";
    }

    const navLinks = document.querySelectorAll(".header .nav li a");
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }
    });
}
setActiveNavLink();


/* ==============================
   3. Typing Animation HEHE
   ============================== */
if(document.querySelector(".typing")) {
    var typed = new Typed(".typing", {
        strings: ["", "Web Designer", "Web Developer", "Graphic Designer", "Programmer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
}


/* ==============================
   4. TimeAPI.io API po ito sir oh
   ============================== */
async function updateServerTime() {
    const serverTimeElements = document.querySelectorAll(".server-time");

    try {
        const response = await fetch('https://timeapi.io/api/Time/current/zone?timeZone=Asia/Manila');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        let currentDate = new Date(data.dateTime);

        const tick = () => {
            currentDate.setSeconds(currentDate.getSeconds() + 1);
            const dateString = currentDate.toLocaleString();
            serverTimeElements.forEach(el => {
                el.innerText = "System Live: " + dateString;
            });
        };

        tick(); 
        setInterval(tick, 1000);

    } catch (err) {
        console.error("API Error:", err);
        
        let localDate = new Date();
        const localTick = () => {
            localDate.setSeconds(localDate.getSeconds() + 1);
            serverTimeElements.forEach(el => {
                el.innerText = "Local System: " + localDate.toLocaleString();
            });
        };
        
        localTick();
        setInterval(localTick, 1000);
    }
}
updateServerTime();


/* ==============================
   5. Dynamic Age Calculator
   ============================== */
function updateAge() {
    const birthdaySpan = document.getElementById("birthday");
    const ageSpan = document.getElementById("age");

    if (!birthdaySpan || !ageSpan) return;

    const birthDate = new Date(birthdaySpan.innerText);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    ageSpan.innerText = age;
}
updateAge();

/* ==============================
   6. Contact Form sir EmailAPI po sir oh
   ============================== */
// Verify if emailjs exists (prevents errors on pages that don't load the script)
if (typeof emailjs !== 'undefined') {
    const PUBLIC_KEY = "zYErZYfpHbuaoUjyu"; 
    try {
        emailjs.init({ publicKey: PUBLIC_KEY });
        console.log("EmailJS Initialized successfully.");
    } catch (error) {
        console.error("EmailJS Initialization FAILED:", error);
    }
}

function sendMail() {
    if (typeof emailjs === 'undefined') {
        alert("EmailJS is not loaded on this page.");
        return;
    }

    const SERVICE_ID = "service_0re9ouq"; 
    const TEMPLATE_ID = "template_wte88rr"; 

    const nameInput = document.querySelector("input[name='name']");
    const emailInput = document.querySelector("input[name='email']");
    const subjectInput = document.querySelector("input[name='subject']");
    const messageInput = document.querySelector("textarea[name='message']");

    if(!nameInput || !emailInput || !subjectInput || !messageInput) return;

    const name = nameInput.value;
    const email = emailInput.value;
    const subject = subjectInput.value;
    const message = messageInput.value;

    if(!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }

    const btn = document.querySelector(".contact-form .btn");
    const originalText = "Send Message";
    btn.innerText = "Sending...";
    btn.disabled = true;

    const params = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    try {
        emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
        .then((res) => {
            console.log("SUCCESS!", res.status, res.text);
            alert("Message sent successfully!");
            document.getElementById("contact-form").reset();
            btn.innerText = originalText;
            btn.disabled = false;
        })
        .catch((error) => {
            console.error("FAILED...", error);
            alert("Failed to send message. Error: " + JSON.stringify(error));
            btn.innerText = originalText;
            btn.disabled = false;
        });
    } catch (err) {
        console.error("CRITICAL ERROR:", err);
        alert("Critical Error: " + err.message + ". Check console (F12) for details.");
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

/* ==============================
   7. Comments Slider Logic Transaction po sir oh
   ============================== */
let commentsDb = JSON.parse(localStorage.getItem("siteComments")) || [];
let currentSlideIndex = 0;
let slideInterval;

function renderComments() {
    const slider = document.getElementById("comments-slider");
    const displayArea = document.getElementById("comment-display-area");

    // Safety check: Exit if we are not on the contact page
    if (!slider || !displayArea) return;

    // Hide the section entirely if there are no comments saved
    if (commentsDb.length === 0) {
        displayArea.style.display = "none";
        return;
    }

    displayArea.style.display = "flex";
    slider.innerHTML = ""; // Clear existing elements

    // Generate the HTML for all saved comments
    commentsDb.forEach((comment, index) => {
        const div = document.createElement("div");
        div.className = "comment-box";
        if (index === currentSlideIndex) {
            div.classList.add("active");
        }
        div.innerHTML = `
            <h4>${comment.name} <span>${comment.time}</span></h4>
            <p>${comment.feedback}</p>
        `;
        slider.appendChild(div);
    });

    startSlider();
}

function startSlider() {
    clearInterval(slideInterval); // Stop any existing loop
    
    // Don't cycle if there's only 1 comment
    if(commentsDb.length <= 1) return;

    slideInterval = setInterval(() => {
        const slides = document.querySelectorAll(".comment-box");
        if (slides.length === 0) return;
        
        // Slide out the current comment to the left
        slides[currentSlideIndex].classList.remove("active");
        slides[currentSlideIndex].classList.add("slide-out");

        // Move to the next comment (loop back to start if at the end)
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;

        // Ensure the incoming comment removes any old classes and slides in
        slides[currentSlideIndex].classList.remove("slide-out");
        slides[currentSlideIndex].classList.add("active");

    }, 4000); // Slide every 4 seconds
}

function submitFeedback() {
    const nameInput = document.getElementById("feedback-name");
    const feedbackInput = document.getElementById("feedback-text");
    
    if(!nameInput || !feedbackInput) return;

    const name = nameInput.value;
    const feedback = feedbackInput.value;
    
    if(!name || !feedback) {
        alert("Please enter your name and a comment before posting.");
        return;
    }
    
    // Prevent basic HTML injection
    const safeName = name.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const safeFeedback = feedback.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const timestamp = new Date().toLocaleString();
    
    // Add the new comment to the beginning of our array
    commentsDb.unshift({
        name: safeName,
        feedback: safeFeedback,
        time: timestamp
    });
    
    // Save the updated array back to LocalStorage (our simple database)
    localStorage.setItem("siteComments", JSON.stringify(commentsDb));
    
    // Clears the form text boxes
    document.getElementById("feedback-form").reset();

    // Immediately show the new comment and reset slider
    currentSlideIndex = 0; 
    renderComments();
}

// Initial render on page load
document.addEventListener("DOMContentLoaded", renderComments);