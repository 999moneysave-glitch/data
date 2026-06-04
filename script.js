document.addEventListener("DOMContentLoaded", () => {

    // Scroll to Contact on Get Started click
    const getStartedButton = document.getElementById('getStartedButton');
    if (getStartedButton) {
        getStartedButton.addEventListener('click', function (event) {
            event.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // Scroll to Top Button
    const scrollToTopButton = document.getElementById("scrollToTop");
    if (scrollToTopButton) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                scrollToTopButton.classList.add("show");
            } else {
                scrollToTopButton.classList.remove("show");
            }
        });

        scrollToTopButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Load header and footer
    loadHTML("header.html", "header-container");
    loadHTML("footer.html", "footer-container");

    // Hamburger toggle
    const menuToggle = document.querySelector('.navbar-toggler');
    const top1 = document.querySelector('.spinner-bar.top');
    const middle1 = document.querySelector('.spinner-bar.middle');
    const bottom1 = document.querySelector('.spinner-bar.bottom');
    const ax = document.querySelector('.ax');

    if (menuToggle && top1 && middle1 && bottom1 && ax) {
        menuToggle.addEventListener('click', function () {
            top1.classList.toggle('toggleTop');
            middle1.classList.toggle('toggleMdl');
            bottom1.classList.toggle('toggleBtm');
            ax.classList.toggle('rotateX');
        });
    }

    // Toggle Get Started Button on menu open
    const toggleButton = document.querySelector('.navbar-toggler-icon');
    if (toggleButton && getStartedButton) {
        toggleButton.addEventListener('click', function () {
            getStartedButton.style.display =
                (getStartedButton.style.display === "none" || getStartedButton.style.display === "")
                    ? "block"
                    : "none";
        });
    }

    // Nav link active class toggle
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Carousel Logic
    const slides = document.querySelector(".slider")?.children || [];
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");
    const indicator = document.querySelector(".indicator");
    let slideIndex = 0;
    let timer;

    function changeSlide() {
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active");
        }
        slides[slideIndex].classList.add("active");
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slides.length;
        changeSlide();
    }

    function prevSlide() {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        changeSlide();
    }

    function updateCircleIndicator() {
        if (!indicator) return;
        for (let i = 0; i < indicator.children.length; i++) {
            indicator.children[i].classList.remove("active");
        }
        indicator.children[slideIndex].classList.add("active");
    }

    function resetTimer() {
        clearInterval(timer);
        timer = setInterval(autoPlay, 4000);
    }

    function autoPlay() {
        nextSlide();
        updateCircleIndicator();
    }

    if (slides.length && prev && next && indicator) {
        prev.addEventListener("click", () => {
            prevSlide();
            updateCircleIndicator();
            resetTimer();
        });

        next.addEventListener("click", () => {
            nextSlide();
            updateCircleIndicator();
            resetTimer();
        });

        function circleIndicator() {
            for (let i = 0; i < slides.length; i++) {
                const div = document.createElement("div");
                div.innerHTML = i + 1;
                div.setAttribute("onclick", "indicateSlide(this)");
                div.id = i;
                if (i === 0) div.className = "active";
                indicator.appendChild(div);
            }
        }

        circleIndicator();
        window.indicateSlide = function (element) {
            slideIndex = parseInt(element.id);
            changeSlide();
            updateCircleIndicator();
            resetTimer();
        }

        changeSlide();
        updateCircleIndicator();
        timer = setInterval(autoPlay, 4000);

        // Stop autoplay when clicking on a slide
        Array.from(slides).forEach(slide => {
            slide.addEventListener("click", (e) => {
                clearInterval(timer);
                e.target.style.border = "1px dotted yellow";
            });
        });
    }

    // Owl Carousel
    if (window.jQuery && $(".testimonial-carousel").length) {
        $(".testimonial-carousel").owlCarousel({
            center: true,
            autoplay: true,
            smartSpeed: 2000,
            dots: true,
            loop: true,
            responsive: {
                0: { items: 1 },
                576: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
            }
        });
    }

    // Circle Zoom Animation
    const circles = document.querySelectorAll('.circle');
    let zoomIndex = 0;

    function zoomIndicators() {
        if (circles.length === 0) return;

        circles[zoomIndex].classList.add('zoomed');

        setTimeout(() => {
            circles[zoomIndex].classList.remove('zoomed');
            zoomIndex = (zoomIndex + 1) % circles.length;
            circles[zoomIndex].classList.add('zoomed');

            setTimeout(() => {
                circles[zoomIndex].classList.remove('zoomed');
            }, 4000);
        }, 4000);

        setTimeout(zoomIndicators, 4000);
    }

    zoomIndicators();

    // Move box/card when clicking #circle1
    const box = document.querySelector('.col-md-4');
    const circleBtn = document.getElementById('circle1');
    let currentRight = 0;
    const increment = 33.33;

    if (box && circleBtn) {
        circleBtn.addEventListener('click', () => {
            if (currentRight < 100) {
                currentRight += increment;
                box.style.right = `${Math.min(currentRight, 100)}%`;
            }
        });
    }

    // Scroll 200px on scrollButton click
    const scrollButton = document.getElementById("scrollButton");
    if (scrollButton) {
        scrollButton.addEventListener("click", function (event) {
            event.preventDefault();
            window.scrollBy({ top: 200, behavior: 'smooth' });
        });
    }
});

// Reusable loader for HTML components
function loadHTML(file, elementId) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            const element = document.getElementById(elementId);
            if (element) {
                element.innerHTML = data;
            } else {
                console.warn(`Element with ID "${elementId}" not found.`);
            }
        })
        .catch(error => console.error(`Error loading ${file}:`, error));
}
