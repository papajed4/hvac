const themeButtons = [
    document.getElementById("themeToggleMobile"),
    document.getElementById("themeToggleDesktop")
];

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
}

themeButtons.forEach(btn => {
    if (!btn) return;
    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        setTheme(current === "dark" ? "light" : "dark");
    });
});

// Load saved theme
setTheme(localStorage.getItem("theme") || "light");


const tabs = document.querySelectorAll(".faq-tab");
const contents = document.querySelectorAll(".faq-content");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
    });
});


const form = document.getElementById("serviceForm");
const successMsg = document.getElementById("successMessage");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            return;
        }

        form.classList.add("d-none");
        successMsg.classList.remove("d-none");
    });
}



const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.classList.add("was-validated");
            return;
        }

        contactForm.classList.add("d-none");
        contactSuccess.classList.remove("d-none");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".trust-stat h3");
    let started = false;

    const startCount = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const duration = 1200;
            const startTime = performance.now();

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const value = Math.floor(progress * target);

                counter.textContent = value.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString() + "+";
                }
            };

            requestAnimationFrame(update);
        });
    };

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !started) {
            started = true;
            startCount();
        }
    }, { threshold: 0.4 });

    observer.observe(document.getElementById("trustStats"));
});


// Add this to your existing main.js

// Quick Quote Form Handler
const quickQuoteForm = document.getElementById('quickQuoteForm');
const quoteSuccess = document.getElementById('quoteSuccess');

if (quickQuoteForm) {
    quickQuoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add loading state
        quickQuoteForm.classList.add('form-loading');
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            quickQuoteForm.classList.remove('form-loading');
            quickQuoteForm.classList.add('d-none');
            quoteSuccess.classList.remove('d-none');
            
            // Reset after 5 seconds
            setTimeout(() => {
                quickQuoteForm.classList.remove('d-none');
                quoteSuccess.classList.add('d-none');
                quickQuoteForm.reset();
            }, 5000);
        }, 1500);
    });
}

// // Floating Emergency Button - Add to every page
// function addEmergencyFloatingButton() {
//     // Check if button already exists
//     if (document.querySelector('.emergency-floating')) return;
    
//     const emergencyBtn = document.createElement('a');
//     emergencyBtn.href = 'tel:+1234567890';
//     emergencyBtn.className = 'emergency-floating';
//     emergencyBtn.innerHTML = '<i class="bi bi-telephone-fill"></i>';
//     document.body.appendChild(emergencyBtn);
// }

// // Call this on every page
// addEmergencyFloatingButton();

// HVAC Seasonal Promo (auto-updates based on season)
function updateSeasonalPromo() {
    const month = new Date().getMonth();
    const promoElement = document.querySelector('.seasonal-promo');
    if (!promoElement) return;
    
    let promoText = '';
    
    if (month >= 4 && month <= 7) { // May-Aug (Summer)
        promoText = '❄️ AC Emergency? Same-day repair available';
    } else if (month >= 8 && month <= 10) { // Sep-Nov (Fall)
        promoText = '🍂 Fall tune-up special - Save 20% on maintenance';
    } else if (month >= 10 || month <= 1) { // Nov-Feb (Winter)
        promoText = '🔥 Furnace not working? 24/7 emergency service';
    } else { // March-April (Spring)
        promoText = '🌱 Spring AC check - Free estimate with maintenance';
    }
    
    promoElement.textContent = promoText;
}

// Call on page load
document.addEventListener('DOMContentLoaded', updateSeasonalPromo);

// Track clicks on call buttons (for analytics)
document.querySelectorAll('[href^="tel:"]').forEach(button => {
    button.addEventListener('click', function() {
        console.log('Call button clicked:', this.href);
        // You can send this to analytics later
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click_to_call', {
                'page_location': window.location.href
            });
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* =========================
   HVAC CHATBOT LOGIC
========================= */

const chatToggle = document.getElementById("chat-toggle");
const chatWindow = document.getElementById("chat-window");
const chatMessages = document.getElementById("chatMessages");
const chatOptions = document.getElementById("chatOptions");

if(chatToggle){
chatToggle.addEventListener("click", () => {
    chatWindow.style.display =
        chatWindow.style.display === "flex" ? "none" : "flex";
});
}

let leadData = {};

function addBotMessage(text){
    const msg = document.createElement("div");
    msg.className="bot-message";
    msg.innerText=text;
    chatMessages.appendChild(msg);
}

function selectService(service){

    leadData.service = service;

    chatOptions.innerHTML = `
        <button onclick="selectProblem('Not Cooling')">Not Cooling</button>
        <button onclick="selectProblem('Strange Noise')">Strange Noise</button>
        <button onclick="selectProblem('Water Leak')">Water Leak</button>
        <button onclick="selectProblem('Won't Turn On')">Won't Turn On</button>
    `;

    addBotMessage("What problem are you experiencing?");
}

function selectProblem(problem){

    leadData.problem = problem;

    chatOptions.innerHTML = `
        <input id="zipInput" class="form-control" placeholder="Enter ZIP Code">
        <button onclick="submitZip()">Next</button>
    `;

    addBotMessage("What ZIP code are you located in?");
}

function submitZip(){

    const zip = document.getElementById("zipInput").value;

    leadData.zip = zip;

    chatOptions.innerHTML = `
        <input id="phoneInput" class="form-control" placeholder="Enter phone number">
        <button onclick="finishLead()">Submit</button>
    `;

    addBotMessage("What phone number can we call?");
}

function finishLead(){

    const phone = document.getElementById("phoneInput").value;

    leadData.phone = phone;

    chatOptions.innerHTML = `
        <a href="tel:+1234567890" class="btn btn-primary btn-sm">Call Now</a>
        <button onclick="sendLead()">Send Request</button>
    `;

    addBotMessage("Thanks! Would you like to call now or send your request?");
}

function sendLead(){

    console.log("Lead captured:", leadData);

    addBotMessage("Your request has been sent. A technician will contact you soon.");

}