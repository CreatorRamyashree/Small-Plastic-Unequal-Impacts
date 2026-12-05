
document.addEventListener("DOMContentLoaded", function () {

    // 1. CONTACT FORM VALIDATION
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            if (formMessage) {
                formMessage.textContent =
                    "Thank you! Your feedback has been completed.";
            }

            contactForm.reset();
        });
    }


    // 2. INTERACTIVE GALLERY FILTERING
    const filterButtons = document.querySelectorAll("[data-filter]");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (item) {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");

            galleryItems.forEach(function (image) {
                const imageCategory = image.dataset.category;

                if (
                    selectedCategory === "all" ||
                    imageCategory === selectedCategory
                ) {
                    image.hidden = false;
                } else {
                    image.hidden = true;
                }
            });
        });
    });


    // 3. LOAD MORE FACTS
    const loadButton = document.getElementById("loadMore");
    const extraFacts = document.getElementById("extraFacts");

    if (loadButton && extraFacts) {
        loadButton.addEventListener("click", function () {
            extraFacts.hidden = false;
            loadButton.hidden = true;
        });
    }


    // 4. QUIZ AUTOMATIC MARKING
    const quizForm = document.getElementById("quizForm");
    const quizResult = document.getElementById("quizResult");

    if (quizForm) {
        quizForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const questions =
                quizForm.querySelectorAll(".quiz-question");

            let score = 0;

            questions.forEach(function (question) {
                const correctAnswer = question.dataset.answer;
                const selectedAnswer =
                    question.querySelector("input:checked");

                if (
                    selectedAnswer &&
                    selectedAnswer.value === correctAnswer
                ) {
                    score++;
                }
            });

            if (quizResult) {
                quizResult.textContent =
                    "You scored " + score + " out of " +
                    questions.length + "!";
                quizResult.setAttribute("tabindex", "-1");
                quizResult.focus();
            }
        });
    }


    // 5. ACCESSIBILITY: KEYBOARD FOCUS
    document.addEventListener("keydown", function (event) {
        if (event.key === "Tab") {
            document.body.classList.add("keyboard-user");
        }
    });

});
