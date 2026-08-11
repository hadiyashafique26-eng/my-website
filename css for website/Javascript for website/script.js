// ================================
// STATISTICS COUNTER
// ================================

const counters = document.querySelectorAll(".stat-number");

counters.forEach(counter => {

    const target = Number(counter.dataset.target);

    let current = 0;

    const updateCounter = () => {

        const increment = target / 100;

        if (current < target) {

            current += increment;

            counter.textContent = Math.ceil(current);

            setTimeout(updateCounter, 20);

        } else {

            counter.textContent = target;

        }

    };

    updateCounter();

});

// ================================
// SERVICE MODAL
// ================================

const serviceButtons = document.querySelectorAll(".learn-more");

const serviceModal = document.getElementById("serviceModal");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalClose = document.getElementById("modalClose");


serviceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const title = button.dataset.title;

        const description = button.dataset.description;

        modalTitle.textContent = title;

        modalDescription.textContent = description;

        serviceModal.classList.add("active");

    });

});


if (serviceModal && modalClose) {

    modalClose.addEventListener("click", () => {

        serviceModal.classList.remove("active");

    });


    serviceModal.addEventListener("click", (event) => {

        if (event.target === serviceModal) {

            serviceModal.classList.remove("active");

        }

    });

}

// ================================
// PORTFOLIO CATEGORY FILTER
// ================================

const filterButtons = document.querySelectorAll(".filter-btn");

const portfolioCards = document.querySelectorAll(".portfolio-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;


        // Remove active class from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });


        // Add active class to clicked button

        button.classList.add("active");


        // Show or hide projects

        portfolioCards.forEach(card => {

            const category = card.dataset.category;


            if (filter === "all" || category === filter) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// ================================
// PORTFOLIO PROJECT LIGHTBOX
// ================================

const projectButtons = document.querySelectorAll(".view-project");

const projectLightbox = document.getElementById("projectLightbox");

const lightboxClose = document.getElementById("lightboxClose");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const lightboxDescription = document.getElementById("lightboxDescription");

const lightboxImage = document.getElementById("lightboxImage");


const projectData = {

    "Bloom Coffee": {
        category: "Branding",
        description: "A warm and welcoming visual identity created for a modern coffee brand.",
        number: "01"
    },

    "Sol Skin": {
        category: "Branding",
        description: "A clean and elegant identity designed for a contemporary skincare brand.",
        number: "02"
    },

    "Velvet Café": {
        category: "Branding",
        description: "A sophisticated brand identity created for a stylish café experience.",
        number: "03"
    },

    "Sora Beauty": {
        category: "Branding",
        description: "A soft and refined visual identity designed for a beauty brand.",
        number: "04"
    },

    "Nova Finance": {
        category: "Web Design",
        description: "A modern website concept designed to make financial information simple and accessible.",
        number: "05"
    },

    "Mellow Studio": {
        category: "Web Design",
        description: "A calm and creative website designed for a contemporary design studio.",
        number: "06"
    },

    "Orbit Travel": {
        category: "Web Design",
        description: "A vibrant travel website concept designed to inspire exploration.",
        number: "07"
    },

    "Haven Interiors": {
        category: "Web Design",
        description: "A sophisticated digital experience created for an interior design studio.",
        number: "08"
    },

    "Luma App": {
        category: "UI/UX",
        description: "A simple and intuitive mobile experience focused on clean user interaction.",
        number: "09"
    },

    "Pulse Health": {
        category: "UI/UX",
        description: "A user-friendly digital health experience designed around accessibility and clarity.",
        number: "10"
    },

    "Flow Finance": {
        category: "UI/UX",
        description: "A streamlined financial interface designed to make managing money easier.",
        number: "11"
    },

    "Echo Music": {
        category: "UI/UX",
        description: "A modern music interface designed around discovery and effortless navigation.",
        number: "12"
    }

};


projectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const projectCard = button.closest(".portfolio-card");

        const projectTitle =
            projectCard.querySelector("h3").textContent.trim();

        const project = projectData[projectTitle];


        if (!project) {
            return;
        }


        lightboxTitle.textContent = projectTitle;

        lightboxCategory.textContent = project.category;

        lightboxDescription.textContent = project.description;

        lightboxImage.textContent = project.number;


        projectLightbox.classList.add("active");

    });

});


if (lightboxClose) {

    lightboxClose.addEventListener("click", () => {

        projectLightbox.classList.remove("active");

    });

}


if (projectLightbox) {

    projectLightbox.addEventListener("click", (event) => {

        if (event.target === projectLightbox) {

            projectLightbox.classList.remove("active");

        }

    });

}

// ================================
// BLOG CATEGORY FILTER
// ================================

const blogFilters = document.querySelectorAll(".blog-filter");

const blogCards = document.querySelectorAll(".blog-card");


blogFilters.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;


        blogFilters.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        blogCards.forEach(card => {

            const cardCategory = card.dataset.category;


            if (
                category === "all" ||
                cardCategory === category
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});

/* =================================
   CLIENT TESTIMONIAL SLIDER
================================= */

const testimonialSlides =
    document.querySelectorAll(".testimonial-slide");

const testimonialDots =
    document.querySelectorAll(".testimonial-dot");

const testimonialPrev =
    document.querySelector(".testimonial-prev");

const testimonialNext =
    document.querySelector(".testimonial-next");


if (
    testimonialSlides.length > 0 &&
    testimonialDots.length > 0 &&
    testimonialPrev &&
    testimonialNext
) {

    let testimonialIndex = 0;


    function showTestimonial(index) {

        testimonialSlides.forEach(function (slide) {

            slide.classList.remove("active");

        });


        testimonialDots.forEach(function (dot) {

            dot.classList.remove("active");

        });


        testimonialSlides[index].classList.add("active");

        testimonialDots[index].classList.add("active");

    }


    /* NEXT */

    testimonialNext.addEventListener("click", function () {

        testimonialIndex++;

        if (
            testimonialIndex >= testimonialSlides.length
        ) {
            testimonialIndex = 0;
        }

        showTestimonial(testimonialIndex);

    });


    /* PREVIOUS */

    testimonialPrev.addEventListener("click", function () {

        testimonialIndex--;

        if (testimonialIndex < 0) {

            testimonialIndex =
                testimonialSlides.length - 1;

        }

        showTestimonial(testimonialIndex);

    });


    /* DOTS */

    testimonialDots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            testimonialIndex = index;

            showTestimonial(testimonialIndex);

        });

    });


    /* AUTO SLIDE */

    setInterval(function () {

        testimonialIndex++;

        if (
            testimonialIndex >= testimonialSlides.length
        ) {
            testimonialIndex = 0;
        }

        showTestimonial(testimonialIndex);

    }, 5000);

}

/* =====================================================
   AURA STUDIOS
   CONTACT PAGE JAVASCRIPT
===================================================== */


/* -----------------------------------------------------
   CONTACT FORM
----------------------------------------------------- */

const contactForm = document.getElementById("contactForm");

const submitButton = document.getElementById("submitButton");

const formMessage = document.getElementById("formMessage");


if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        /* Clear previous message */

        formMessage.textContent = "";

        formMessage.className = "form-message";


        /* Make sure required fields are filled */

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        /* Loading state */

        submitButton.disabled = true;

        submitButton.textContent = "Sending...";


        const formData = new FormData(contactForm);


        try {

            const response = await fetch(
                contactForm.action,
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );


            if (response.ok) {

                formMessage.textContent =
                    "Thank you! Your message has been sent. We'll be in touch soon.";

                formMessage.classList.add("success");

                contactForm.reset();

            } else {

                const data = await response.json();

                if (data.errors) {

                    formMessage.textContent =
                        data.errors
                            .map(error => error.message)
                            .join(", ");

                } else {

                    formMessage.textContent =
                        "Something went wrong. Please try again.";

                }

                formMessage.classList.add("error");

            }


        } catch (error) {

            formMessage.textContent =
                "Unable to send your message right now. Please try again later.";

            formMessage.classList.add("error");

        }


        /* Reset button */

        submitButton.disabled = false;

        submitButton.textContent = "Send Message";

    });

}

/* =========================================
   PORTFOLIO PROJECT LIGHTBOX
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const lightbox = document.getElementById("projectLightbox");

    if (!lightbox) {
        return;
    }

    const closeButton = document.getElementById("lightboxClose");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDescription = document.getElementById("lightboxDescription");

    const cards = document.querySelectorAll(".portfolio-card");

    const descriptions = {
        "Bloom Coffee":
            "A warm and memorable visual identity created for a modern coffee brand focused on community, quality, and everyday rituals.",

        "Nova Finance":
            "A clean and modern financial platform designed to make complex financial information easier to understand and navigate.",

        "Luma App":
            "A thoughtful mobile experience designed around simplicity, intuitive navigation, and a calm visual language.",

        "Sol Skin":
            "A refined skincare identity combining soft visuals, modern typography, and a premium yet approachable personality.",

        "Mellow Studio":
            "A creative studio website designed to showcase work through a calm layout, expressive visuals, and a strong editorial feel.",

        "Pulse Health":
            "A user-focused digital health experience designed to make health information feel clear, accessible, and approachable.",

        "Velvet Café":
            "A sophisticated café identity built around rich visuals, memorable typography, and a warm contemporary atmosphere.",

        "Orbit Travel":
            "A futuristic travel concept combining immersive visuals with a modern interface designed for exploration and discovery.",

        "Flow Finance":
            "A streamlined financial dashboard focused on clear data presentation, intuitive interactions, and effortless navigation.",

        "Sora Beauty":
            "A colorful beauty identity created to feel energetic, expressive, and instantly recognizable across digital platforms.",

        "Haven Interiors":
            "A refined digital experience for an interior design brand, emphasizing elegant imagery, space, and visual storytelling.",

        "Echo Music":
            "A bold digital music experience designed around rhythm, movement, and a visually expressive interface."
    };


    /* OPEN LIGHTBOX */

    cards.forEach(function (card) {

        const button = card.querySelector(".view-project");

        if (!button) {
            return;
        }

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const titleElement = card.querySelector("h3");
            const categoryElement = card.querySelector(".portfolio-info p");
            const imageElement = card.querySelector(".portfolio-image img");

            if (!titleElement) {
                return;
            }

            const title = titleElement.textContent.trim();

            const category = categoryElement
                ? categoryElement.textContent.trim()
                : "Creative Project";

            lightboxTitle.textContent = title;
            lightboxCategory.textContent = category;

            lightboxDescription.textContent =
                descriptions[title] ||
                "A creative project developed by Aura Studios.";

            if (imageElement && lightboxImage) {
                lightboxImage.src = imageElement.src;
                lightboxImage.alt = imageElement.alt || title;
            }

            lightbox.classList.add("active");

            document.body.classList.add("lightbox-open");

        });

    });


    /* CLOSE BUTTON */

    if (closeButton) {

        closeButton.addEventListener("click", function () {

            lightbox.classList.remove("active");

            document.body.classList.remove("lightbox-open");

        });

    }


    /* CLICK OUTSIDE */

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.classList.remove("active");

            document.body.classList.remove("lightbox-open");

        }

    });


    /* ESC KEY */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            lightbox.classList.contains("active")
        ) {

            lightbox.classList.remove("active");

            document.body.classList.remove("lightbox-open");

        }

    });

});

/* =========================================
   BLOG ARTICLE LIGHTBOX
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const blogLightbox =
        document.getElementById("blogLightbox");

    if (!blogLightbox) {
        return;
    }

    const closeButton =
        document.getElementById("blogLightboxClose");

    const category =
        document.getElementById("blogLightboxCategory");

    const title =
        document.getElementById("blogLightboxTitle");

    const date =
        document.getElementById("blogLightboxDate");

    const readTime =
        document.getElementById("blogLightboxReadTime");

    const body =
        document.getElementById("blogLightboxBody");


    const articles = {

        featured: {

            category: "Branding",

            title:
                "Why great brands are built around ideas, not aesthetics.",

            date:
                "June 18, 2026",

            time:
                "6 min read",

            content: `
                <p>
                    Great brands are rarely remembered simply because
                    they look beautiful. They are remembered because
                    they communicate an idea people can understand
                    and connect with.
                </p>

                <p>
                    Visual identity plays an important role, but it
                    should support a larger story. The strongest brands
                    have a clear reason for existing, a distinct
                    personality, and a consistent way of communicating.
                </p>

                <h3>Start with the idea</h3>

                <p>
                    Before choosing colors, fonts, or imagery, ask what
                    the brand actually wants people to feel and remember.
                    That idea becomes the foundation for every creative
                    decision that follows.
                </p>

                <p>
                    When strategy and aesthetics work together, a brand
                    becomes more than something that looks good. It
                    becomes something people recognize and remember.
                </p>
            `
        },


        article1: {

            category: "Branding",

            title:
                "The difference between a brand and a logo.",

            date:
                "June 12, 2026",

            time:
                "5 min read",

            content: `
                <p>
                    A logo is an important part of a brand, but it is
                    not the brand itself. A brand is the complete
                    experience people associate with a business.
                </p>

                <h3>A logo is a symbol</h3>

                <p>
                    Your logo helps people recognize your business.
                    It gives the audience a visual reference point,
                    but recognition alone does not create a strong
                    relationship.
                </p>

                <h3>A brand is an experience</h3>

                <p>
                    Typography, color, tone of voice, customer service,
                    website design, packaging, and even small details
                    contribute to how people perceive a company.
                </p>

                <p>
                    The goal is to make all of these elements feel
                    connected and intentional.
                </p>
            `
        },


        article2: {

            category: "Design",

            title:
                "Why simplicity makes digital experiences better.",

            date:
                "June 7, 2026",

            time:
                "4 min read",

            content: `
                <p>
                    Good digital design is not about putting as many
                    features as possible on a screen. It is about
                    helping people accomplish what they came to do
                    without unnecessary friction.
                </p>

                <h3>Remove what isn't necessary</h3>

                <p>
                    Every button, image, heading, and interaction
                    should have a purpose. Removing distractions
                    can make the important parts of an experience
                    much easier to understand.
                </p>

                <p>
                    Simplicity creates space for users to focus,
                    explore, and make decisions with confidence.
                </p>
            `
        },


        article3: {

            category: "Strategy",

            title:
                "Design strategy: where creativity meets business.",

            date:
                "May 29, 2026",

            time:
                "7 min read",

            content: `
                <p>
                    Creative work becomes more effective when it is
                    connected to a clear business objective.
                </p>

                <h3>Creativity needs direction</h3>

                <p>
                    A strong design strategy begins by understanding
                    the audience, the market, the business goals,
                    and the problem that needs to be solved.
                </p>

                <p>
                    This doesn't make creativity less exciting.
                    Instead, it gives creative decisions a reason
                    behind them.
                </p>

                <p>
                    When strategy and creativity work together,
                    design can become a genuine business advantage.
                </p>
            `
        },


        article4: {

            category: "Digital",

            title:
                "Designing websites people actually enjoy using.",

            date:
                "May 21, 2026",

            time:
                "6 min read",

            content: `
                <p>
                    A beautiful website means little if visitors
                    cannot understand what they are supposed to do.
                    Great websites balance visual design with
                    usability.
                </p>

                <h3>Make the next step obvious</h3>

                <p>
                    Navigation should feel natural, information
                    should be easy to scan, and important actions
                    should be clearly visible.
                </p>

                <p>
                    When users don't have to think about how a
                    website works, they can focus on what the
                    website is actually offering.
                </p>
            `
        },


        article5: {

            category: "Branding",

            title:
                "How consistency builds brand trust.",

            date:
                "May 15, 2026",

            time:
                "5 min read",

            content: `
                <p>
                    Consistency helps people recognize and remember
                    a brand. More importantly, it helps create a sense
                    of reliability.
                </p>

                <h3>Consistency across every touchpoint</h3>

                <p>
                    A brand should feel connected across its website,
                    social media, packaging, advertisements, and
                    customer communications.
                </p>

                <p>
                    When people know what to expect from a brand,
                    every interaction reinforces familiarity and trust.
                </p>
            `
        },


        article6: {

            category: "Design",

            title:
                "Designing with emotion in mind.",

            date:
                "May 8, 2026",

            time:
                "4 min read",

            content: `
                <p>
                    The best digital experiences don't just
                    communicate information. They create an emotional
                    response.
                </p>

                <h3>People remember how experiences feel</h3>

                <p>
                    Color, typography, imagery, animation, spacing,
                    and language can all influence how someone feels
                    while interacting with a digital product.
                </p>

                <p>
                    Thoughtful emotional design can make an experience
                    feel more human, memorable, and engaging.
                </p>
            `
        }

    };


    /* OPEN ARTICLE */

    const blogButtons =
        document.querySelectorAll(".blog-read-more");


    blogButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const articleID =
                button.getAttribute("data-blog");

            const article =
                articles[articleID];

            if (!article) {
                return;
            }


            category.textContent =
                article.category;

            title.textContent =
                article.title;

            date.textContent =
                article.date;

            readTime.textContent =
                article.time;

            body.innerHTML =
                article.content;


            blogLightbox.classList.add("active");

            document.body.classList.add(
                "blog-lightbox-open"
            );

        });

    });


    /* CLOSE BUTTON */

    closeButton.addEventListener("click", function () {

        blogLightbox.classList.remove("active");

        document.body.classList.remove(
            "blog-lightbox-open"
        );

    });


    /* CLICK OUTSIDE */

    blogLightbox.addEventListener(
        "click",
        function (event) {

            if (event.target === blogLightbox) {

                blogLightbox.classList.remove(
                    "active"
                );

                document.body.classList.remove(
                    "blog-lightbox-open"
                );

            }

        }
    );


    /* ESCAPE */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                blogLightbox.classList.contains("active")
            ) {

                blogLightbox.classList.remove(
                    "active"
                );

                document.body.classList.remove(
                    "blog-lightbox-open"
                );

            }

        }
    );

});

/* =====================================================
   BLOG ARTICLE SYSTEM
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const detailTitle = document.getElementById("detailTitle");

    /* Only run this code on blog-detail.html */
    if (!detailTitle) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const article = params.get("article");


    const articles = {

        "brand-logo": {
            category: "BRANDING",
            title: "The difference between a brand and a logo.",
            intro: "Your logo is only one part of the experience people associate with your brand.",
            date: "June 12, 2026",
            readTime: "5 min read",
            image: "brand-logo.jpg",
            alt: "Brand identity and logo design"
        },


        "minimal-design": {
            category: "DESIGN",
            title: "Why simplicity makes digital experiences better.",
            intro: "Good design isn't about adding more. Sometimes the best solution is removing what isn't necessary.",
            date: "June 7, 2026",
            readTime: "4 min read",
            image: "minimal-web.jpg",
            alt: "Minimalist web design"
        },


        "design-strategy": {
            category: "STRATEGY",
            title: "Design strategy: where creativity meets business.",
            intro: "Great creative work becomes more powerful when it is connected to a clear business objective.",
            date: "May 29, 2026",
            readTime: "7 min read",
            image: "brand-strategy.jpg",
            alt: "Brand strategy and creative planning"
        },


        "website-design": {
            category: "DIGITAL",
            title: "Designing websites people actually enjoy using.",
            intro: "A beautiful website means little if visitors cannot easily understand where to go next.",
            date: "May 21, 2026",
            readTime: "6 min read",
            image: "website-design.jpg",
            alt: "Website design"
        },


        "brand-consistency": {
            category: "BRANDING",
            title: "How consistency builds brand trust.",
            intro: "Consistency helps people recognize, remember, and trust your brand across every touchpoint.",
            date: "May 15, 2026",
            readTime: "5 min read",
            image: "brand-consistency.jpg",
            alt: "Consistent brand identity"
        },


        "emotional-design": {
            category: "DESIGN",
            title: "Designing with emotion in mind.",
            intro: "The best digital experiences don't just communicate information. They make people feel something.",
            date: "May 8, 2026",
            readTime: "4 min read",
            image: "emotional-design.jpg",
            alt: "Emotional digital design"
        }

    };


    /*
       If someone opens blog-detail.html
       without selecting an article,
       show the first article.
    */

    const selectedArticle = articles[article] || articles["brand-logo"];


    document.getElementById("detailCategory").textContent =
        selectedArticle.category;

    document.getElementById("detailTitle").textContent =
        selectedArticle.title;

    document.getElementById("detailIntro").textContent =
        selectedArticle.intro;

    document.getElementById("detailDate").textContent =
        selectedArticle.date;

    document.getElementById("detailReadTime").textContent =
        selectedArticle.readTime;

    document.getElementById("detailImage").src =
        selectedArticle.image;

    document.getElementById("detailImage").alt =
        selectedArticle.alt;


    document.title =
        selectedArticle.title + " | Aura Studios";

});

/* =========================================
   BLOG ARTICLE SYSTEM
   ========================================= */

const blogArticles = {

    1: {
        category: "BRANDING",
        title: "The difference between a brand and a logo.",
        intro: "Your logo is only one part of the experience people associate with your brand.",
        image: "brand-logo.jpg",
        date: "June 12, 2026",
        readTime: "5 min read",

        content: `
            <p class="article-lead">
                A logo is often the first thing people think of when
                they hear the word brand. But a logo is only one small
                part of a much larger experience.
            </p>

            <p>
                A strong brand is built through the ideas, emotions,
                values, and experiences that surround the visual identity.
            </p>

            <h2>
                A logo is a symbol. A brand is an experience.
            </h2>

            <p>
                Your logo helps people recognize you, but your brand
                determines what they remember about you. Every interaction
                contributes to that experience, from your website and
                packaging to your tone of voice and customer service.
            </p>

            <p>
                This is why great branding begins with strategy. Before
                choosing colors, fonts, or shapes, it is important to
                understand what the brand stands for and who it is trying
                to connect with.
            </p>

            <blockquote>
                Great brands aren't remembered because they look good.
                They're remembered because they mean something.
            </blockquote>

            <h2>
                Design should support the idea.
            </h2>

            <p>
                When the underlying idea is clear, the visual identity
                becomes much more meaningful. The design is no longer
                simply something that looks good. It communicates something.
            </p>

            <p>
                The strongest brands create consistency across every
                touchpoint while still feeling human, intentional,
                and distinctive.
            </p>
        `
    },


    2: {
        category: "DESIGN",
        title: "Why simplicity makes digital experiences better.",
        intro: "Good design isn't about adding more. Sometimes the best solution is removing what isn't necessary.",
        image: "minimal-web.jpg",
        date: "June 7, 2026",
        readTime: "4 min read",

        content: `
            <p class="article-lead">
                Digital experiences often become complicated because
                designers try to solve every problem at once. But
                simplicity can make an experience clearer, faster,
                and more enjoyable.
            </p>

            <p>
                Every element on a page competes for attention. When
                there are too many buttons, colors, messages, or
                visual elements, users can struggle to understand
                what matters most.
            </p>

            <h2>
                Less can communicate more.
            </h2>

            <p>
                Minimal design does not mean empty design. It means
                making deliberate decisions about what deserves to
                be there and what can be removed.
            </p>

            <p>
                A clear hierarchy helps visitors understand where
                they are, what they should look at, and what action
                they can take next.
            </p>

            <blockquote>
                Good design removes friction between people and
                what they came to accomplish.
            </blockquote>

            <h2>
                Clarity should always come first.
            </h2>

            <p>
                The strongest digital experiences feel effortless.
                Users should not have to think about how a website
                works. They should simply be able to use it.
            </p>
        `
    },


    3: {
        category: "STRATEGY",
        title: "Design strategy: where creativity meets business.",
        intro: "Great creative work becomes more powerful when it is connected to a clear business objective.",
        image: "brand-strategy.jpg",
        date: "May 29, 2026",
        readTime: "7 min read",

        content: `
            <p class="article-lead">
                Creativity is powerful, but creative decisions become
                even more effective when they are connected to a
                clear strategic purpose.
            </p>

            <p>
                Design strategy creates a bridge between what a
                business wants to achieve and what its audience
                actually needs.
            </p>

            <h2>
                Start with the problem, not the visual.
            </h2>

            <p>
                Before choosing colors, layouts, or typography,
                designers should understand the challenge they are
                trying to solve. Who is the audience? What does the
                business need to communicate? What action should
                people take?
            </p>

            <p>
                Answering these questions gives creative decisions
                direction instead of allowing design to become
                decoration.
            </p>

            <blockquote>
                Strategy gives creativity a direction. Creativity
                gives strategy a voice.
            </blockquote>

            <h2>
                Design should create measurable value.
            </h2>

            <p>
                Whether the goal is increasing awareness, improving
                conversions, building trust, or creating a stronger
                customer experience, design should contribute to
                the larger objective.
            </p>
        `
    },


    4: {
        category: "DIGITAL",
        title: "Designing websites people actually enjoy using.",
        intro: "A beautiful website means little if visitors cannot easily understand where to go next.",
        image: "website-design.jpg",
        date: "May 21, 2026",
        readTime: "6 min read",

        content: `
            <p class="article-lead">
                A successful website is more than a collection of
                attractive pages. It should help visitors understand,
                explore, and act without unnecessary friction.
            </p>

            <p>
                The best websites combine visual design with
                thoughtful structure. Every section should have
                a reason for being there.
            </p>

            <h2>
                Make the next step obvious.
            </h2>

            <p>
                Visitors should not have to search for basic
                information or wonder where a button will take them.
                Clear navigation and strong visual hierarchy make
                websites easier to understand.
            </p>

            <p>
                This becomes especially important on mobile devices,
                where limited screen space makes every design
                decision more noticeable.
            </p>

            <blockquote>
                A great website doesn't make people think about
                using the website. It lets them focus on what they came for.
            </blockquote>

            <h2>
                Design for people first.
            </h2>

            <p>
                When usability and aesthetics work together, the
                result feels natural. The website looks intentional
                while still making the user's journey simple.
            </p>
        `
    },


    5: {
        category: "BRANDING",
        title: "How consistency builds brand trust.",
        intro: "Consistency helps people recognize, remember, and trust your brand across every touchpoint.",
        image: "brand-consistency.jpg",
        date: "May 15, 2026",
        readTime: "5 min read",

        content: `
            <p class="article-lead">
                Trust is rarely created through a single interaction.
                It develops through repeated experiences that feel
                familiar and reliable.
            </p>

            <p>
                This is why consistency matters so much in branding.
                When a brand looks, sounds, and behaves consistently,
                people know what to expect.
            </p>

            <h2>
                Consistency creates recognition.
            </h2>

            <p>
                Colors, typography, imagery, tone of voice, and
                messaging all contribute to how people recognize
                a brand.
            </p>

            <p>
                These elements do not need to make every piece of
                communication identical. Instead, they should share
                a recognizable visual and emotional language.
            </p>

            <blockquote>
                Familiarity creates recognition. Consistency turns
                recognition into trust.
            </blockquote>

            <h2>
                Every touchpoint matters.
            </h2>

            <p>
                A brand is experienced through websites, packaging,
                social media, emails, customer service, and countless
                small interactions. Consistency across these moments
                helps create a stronger overall experience.
            </p>
        `
    },


    6: {
        category: "DESIGN",
        title: "Designing with emotion in mind.",
        intro: "The best digital experiences don't just communicate information. They make people feel something.",
        image: "emotional-design.jpg",
        date: "May 8, 2026",
        readTime: "4 min read",

        content: `
            <p class="article-lead">
                People rarely remember every detail of an experience,
                but they often remember how that experience made them
                feel.
            </p>

            <p>
                Emotional design considers the feelings created by
                a product, website, or brand. Color, typography,
                imagery, motion, and language can all influence
                those feelings.
            </p>

            <h2>
                Design communicates beyond words.
            </h2>

            <p>
                A warm color palette can create a sense of comfort.
                Bold typography can communicate confidence. Spacious
                layouts can make an experience feel calm and refined.
            </p>

            <p>
                These choices work together to create an emotional
                impression before a visitor has even read every word
                on the page.
            </p>

            <blockquote>
                People may forget what a design said, but they
                remember how it made them feel.
            </blockquote>

            <h2>
                Emotion should support the purpose.
            </h2>

            <p>
                Emotional design is not about making everything
                dramatic. The goal is to create a feeling that
                supports the message and purpose of the experience.
            </p>

            <p>
                When visual decisions and emotional intent work
                together, a digital experience becomes more memorable.
            </p>
        `
    }

};


/* =========================================
   LOAD SELECTED BLOG ARTICLE
   ========================================= */

const articlePage = document.querySelector(".article-page");

if (articlePage) {

    const params = new URLSearchParams(window.location.search);

    const articleNumber = params.get("article") || "1";

    const article = blogArticles[articleNumber] || blogArticles[1];


    document.title =
        `${article.title} | Aura Studios`;


    document.getElementById("articleCategory").textContent =
        article.category;


    document.getElementById("articleTitle").textContent =
        article.title;


    document.getElementById("articleIntro").textContent =
        article.intro;


    document.getElementById("articleDate").textContent =
        article.date;


    document.getElementById("articleReadTime").textContent =
        article.readTime;


    document.getElementById("articleImage").src =
        article.image;


    document.getElementById("articleImage").alt =
        article.title;


    document.getElementById("articleContent").innerHTML =
        article.content;

}