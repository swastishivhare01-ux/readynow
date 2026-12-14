/* ==========================================
   READY NOW - EMERGENCY PREPAREDNESS WEBSITE
   External JavaScript File
========================================== */


/* ==========================================
   1. HOMEPAGE - EMERGENCY READINESS CHECKER
========================================== */

const readinessButton = document.getElementById("checkReadiness");

if (readinessButton) {

    readinessButton.addEventListener("click", function () {

        const answer = document.getElementById("readiness").value;
        const result = document.getElementById("readinessResult");

        if (answer === "yes") {

            result.textContent =
                "Great! Make sure your emergency kit is updated regularly.";

            result.style.color = "green";

        } else if (answer === "no") {

            result.textContent =
                "Start preparing one today. Keep water, food and first-aid supplies ready.";

            result.style.color = "red";

        } else {

            result.textContent =
                "Please select an answer first.";

            result.style.color = "orange";

        }

    });

}


/* ==========================================
   2. EMERGENCY GUIDE SEARCH
   Used on guides.html
========================================== */
/* ==========================================
   2. EMERGENCY GUIDE SEARCH
   Used on guides.html
========================================== */

const guideSearch = document.getElementById("guideSearch");

if (guideSearch) {

    guideSearch.addEventListener("input", function () {

        const searchValue = guideSearch.value.toLowerCase();

        const guideCards = document.querySelectorAll(".guide-card");

        let visibleCards = 0;

        guideCards.forEach(function (card) {

            const guideText = card.textContent.toLowerCase();

            if (guideText.includes(searchValue)) {

                card.style.display = "block";
                visibleCards++;

            } else {

                card.style.display = "none";

            }

        });

        const noGuides = document.getElementById("noGuides");

        if (noGuides) {

            noGuides.hidden = visibleCards !== 0;

        }

    });

}

           


/* ==========================================
   3. EMERGENCY PREPARATION CHECKLIST
   Used on preparation.html
========================================== */

/* ==========================================
   3. EMERGENCY PREPARATION CHECKLIST
   Used on preparation.html
========================================== */

const checklist = document.querySelectorAll(".check-item");

if (checklist.length > 0) {

    function updateProgress() {

        let completedItems = 0;

        checklist.forEach(function (item) {

            if (item.checked) {
                completedItems++;
            }

        });

        const totalItems = checklist.length;

        const percentage =
            Math.round((completedItems / totalItems) * 100);

        const progressText =
            document.getElementById("progressText");

        const progressBar =
            document.getElementById("progressBar");

        const progressTrack =
            document.getElementById("progressTrack");

        if (progressText) {
            progressText.textContent =
                completedItems + " of " + totalItems +
                " items completed (" + percentage + "%)";
        }

        if (progressBar) {
            progressBar.style.width = percentage + "%";
        }

        if (progressTrack) {
            progressTrack.setAttribute(
                "aria-valuenow",
                percentage
            );
        }

    }

    checklist.forEach(function (item) {

        item.addEventListener("change", updateProgress);

    });

    updateProgress();

}


/* ==========================================
   4. INTERACTIVE SAFETY QUIZ
   Used on quiz.html
========================================== */

const quizForm = document.getElementById("quizForm");

if (quizForm) {

    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let score = 0;

        const answers = {

            q1: "112",
            q2: "leave",
            q3: "power",
            q4: "calm"

        };

        const totalQuestions = Object.keys(answers).length;

        for (let question in answers) {

            const selectedAnswer =
                document.querySelector(
                    'input[name="' + question + '"]:checked'
                );

            if (selectedAnswer &&
                selectedAnswer.value === answers[question]) {

                score++;

            }

        }

        const result =
            document.getElementById("quizResult");

        result.textContent =
            "Your Score: " + score + " / " + totalQuestions;

        if (score === totalQuestions) {

            result.textContent +=
                " Excellent! You know your safety basics.";

        } else if (score >= 2) {

            result.textContent +=
                " Good effort! Keep learning emergency safety.";

        } else {

            result.textContent +=
                " Keep practising and learn the emergency guidelines.";

        }

    });

}


/* ==========================================
   5. QUIZ RETRY BUTTON
========================================== */

const retryButton = document.getElementById("retryQuiz");

if (retryButton) {

    retryButton.addEventListener("click", function () {

        const form = document.getElementById("quizForm");

        if (form) {

            form.reset();

        }

        const result =
            document.getElementById("quizResult");

        if (result) {

            result.textContent = "";

        }

    });

}


/* ==========================================
   6. CONTACT FORM VALIDATION
   Used on contact.html
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        const formResult =
            document.getElementById("formResult");

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || message === "") {

            formResult.textContent =
                "Please fill in all required fields.";

            formResult.style.color = "red";

        } else if (!emailPattern.test(email)) {

            formResult.textContent =
                "Please enter a valid email address.";

            formResult.style.color = "red";

        } else {

            formResult.textContent =
                "Thank you! Your form has been validated successfully.";

            formResult.style.color = "green";

            contactForm.reset();

        }

    });

}