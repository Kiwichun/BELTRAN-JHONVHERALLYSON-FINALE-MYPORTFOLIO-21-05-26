function initPortfolioScripts() {

    console.log("Portfolio scripts initialized");

    /* NAV ACTIVE + SCROLL SPY */

    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section");
    const OFFSET = 80;

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const match = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", match);
        });
    }

    function smoothMoveTo(target) {
        window.scrollTo({
            top: target.offsetTop - OFFSET,
            behavior: "smooth"
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            smoothMoveTo(target);
        });
    });

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();

            if (
                rect.top <= OFFSET + 80 &&
                rect.bottom >= OFFSET + 80
            ) {
                currentSection = section.id;
            }
        });

        if (currentSection) {
            setActiveLink(currentSection);
        }
    });

    /* ABOUT SLIDERS */

    const sliders = document.querySelectorAll(".skill-range");

    function updateSlider(slider) {
        const value = Number(slider.value);

        const valueSpan = document.getElementById(
            slider.id.replace("Range", "Value")
        );

        if (valueSpan) {
            valueSpan.textContent = value + "%";
        }

        slider.style.background = `
            linear-gradient(
                to right,
                #00FFFF 0%,
                #00FFFF ${value}%,
                #EDECEC ${value}%,
                #EDECEC 100%
            )
        `;
    }

    sliders.forEach(slider => {
        slider.addEventListener("input", () => updateSlider(slider));
        updateSlider(slider);
    });

    /* PROJECT FILTER */

    const filterButtons = document.querySelectorAll(".project-buttons button");
    const projects = document.querySelectorAll(".project-card");

    if (filterButtons.length && projects.length) {

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {

                filterButtons.forEach(btn =>
                    btn.classList.remove("active-project")
                );

                button.classList.add("active-project");

                const filter = button.dataset.filter;

                projects.forEach(project => {
                    const type = project.dataset.type;
                    const isMatch = filter === "all" || type === filter;

                    project.classList.toggle("show", isMatch);
                    project.classList.toggle("hide", !isMatch);
                });

            });
        });

        projects.forEach(project => project.classList.add("show"));
    }

    /* FEEDBACK SLIDER */

    const feedbackCards = document.querySelectorAll(".feedback-card");
    const feedbackButtons = document.querySelectorAll(".feedback-btn");

    let current = 1;

    function updateFeedback() {

        if (!feedbackCards.length || !feedbackButtons.length) return;

        feedbackCards.forEach(card => {
            card.classList.remove(
                "left-feedback",
                "active-feedback",
                "right-feedback"
            );
        });

        feedbackButtons.forEach(btn =>
            btn.classList.remove("active-btn")
        );

        const left = (current - 1 + feedbackCards.length) % feedbackCards.length;
        const right = (current + 1) % feedbackCards.length;

        feedbackCards[left].classList.add("left-feedback");
        feedbackCards[current].classList.add("active-feedback");
        feedbackCards[right].classList.add("right-feedback");

        feedbackButtons[current].classList.add("active-btn");
    }

    feedbackButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            current = index;
            updateFeedback();
        });
    });

    updateFeedback();

    /* CONTACT FORM */

    const contactForm = document.getElementById("contactForm");
    const emailInput = document.getElementById("email");
    const contactMsg = document.getElementById("contactMsg");

    if (contactForm && emailInput && contactMsg) {

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            emailInput.value = "";

            contactMsg.textContent = "Message sent!";
            contactMsg.style.opacity = "1";

            setTimeout(() => {
                contactMsg.textContent = "";
            }, 2000);
        });
    }
}