// Burger Menu Toggle
const burgerMenu = document.getElementById("burgerMenu");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

burgerMenu.addEventListener("click", () => {
    burgerMenu.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        burgerMenu.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Typing effect
const text = ["Software Developer", "C# Developer", "Web Developer"];
let i = 0, j = 0;
let current = "";
let isDeleting = false;

function type() {
    current = text[i];
    document.getElementById("typing").textContent = current.substring(0, j);

    if (!isDeleting && j < current.length) {
        j++;
    } else if (isDeleting && j > 0) {
        j--;
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}
type();

// Fade-in animation
const fades = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    fades.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
});

// Dark mode toggle
document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("light");
};

// Back to top button
const topBtn = document.getElementById("topBtn");
if (topBtn) {
    window.onscroll = () => {
        topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    };

    topBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
}

// EMAILJS
(function(){
    emailjs.init("YOUR_PUBLIC_KEY");
})();

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    .then(() => {
        document.getElementById("status").innerText = "Message sent!";
    }, () => {
        document.getElementById("status").innerText = "Error sending message.";
    });
});

// Project viewer navigation
const projectCards = document.querySelectorAll('.project-display .project-card');
const prevProjectBtn = document.getElementById('projectPrev');
const nextProjectBtn = document.getElementById('projectNext');
const projectProgressFill = document.getElementById('projectProgress');
let projectIndex = 0;
let progressFrame;
let progressStart;
const progressDuration = 12000; // 12 seconds per project

function showProject(index) {
    if (projectCards.length === 0) return;
    projectCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
}

function setProject(index) {
    projectIndex = (index + projectCards.length) % projectCards.length;
    showProject(projectIndex);
    resetProgress();
}

function goToNextProject() {
    setProject(projectIndex + 1);
}

function goToPrevProject() {
    setProject(projectIndex - 1);
}

function animateProgress(timestamp) {
    if (!progressStart) progressStart = timestamp;
    const elapsed = timestamp - progressStart;
    const percent = Math.min(100, (elapsed / progressDuration) * 100);
    projectProgressFill.style.width = `${percent}%`;
    if (elapsed < progressDuration) {
        progressFrame = requestAnimationFrame(animateProgress);
    } else {
        goToNextProject();
    }
}

function resetProgress() {
    cancelAnimationFrame(progressFrame);
    progressStart = null;
    projectProgressFill.style.width = '0%';
    progressFrame = requestAnimationFrame(animateProgress);
}

if (prevProjectBtn) {
    prevProjectBtn.addEventListener('click', goToPrevProject);
}

if (nextProjectBtn) {
    nextProjectBtn.addEventListener('click', goToNextProject);
}

showProject(projectIndex);
resetProgress();





