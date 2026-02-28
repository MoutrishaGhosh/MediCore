const steps = document.querySelectorAll('.step');

// Function to handle steps animation
function animateSteps() {
    steps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        // Check if the step is in the viewport
        if (rect.top <= windowHeight * 0.75 && rect.bottom >= 0) {
            // Add delay based on index to stagger animations
            setTimeout(() => {
                step.classList.add('in-view');
                // step.classList.remove('exit-view');
            }, index * 200); // 200ms delay between each step
        } else if (rect.top > windowHeight || rect.bottom < 0) {
            // step.classList.remove('in-view');
            // step.classList.add('exit-view');
        }
    });
}

// Run animation on scroll and on initial load
window.addEventListener('scroll', animateSteps);
window.addEventListener('load', animateSteps);
        // Select all Heimlich steps with the new class 'step-right'
const heimlichSteps = document.querySelectorAll('.emergency-container2 .step-right');

// Function to animate Heimlich steps
function animateHeimlichSteps() {
    heimlichSteps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        // Delay for each step
        const delay = index * 0.3;

        // Check if the step is in the viewport
        if (rect.top <= windowHeight * 0.75 && rect.bottom >= 0) {
            step.style.animationDelay = `${delay}s`;
            step.classList.add('in-view');
        } else if (rect.top > windowHeight || rect.bottom < 0) {
            // step.classList.remove('in-view');
        }
    });
}


window.addEventListener('scroll', animateHeimlichSteps);
window.addEventListener('load', animateHeimlichSteps);
