// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all menu buttons and sections
    const menuButtons = document.querySelectorAll('.menu-btn');
    const sections = document.querySelectorAll('.section');

    // Add click event to each menu button
    menuButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the target section from data attribute
            const targetSection = this.getAttribute('data-section');

            // Remove active class from all buttons
            menuButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));

            // Show target section
            const activeSection = document.getElementById(targetSection);
            if (activeSection) {
                activeSection.classList.add('active');
            }

            // Smooth scroll to top of content
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Load saved checkbox states from localStorage
    loadCheckboxStates();

    // Save checkbox states when changed
    const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', function() {
            saveCheckboxStates();
            
            // Add a nice animation when checked
            if (this.checked) {
                this.parentElement.style.animation = 'none';
                setTimeout(() => {
                    this.parentElement.style.animation = 'checkAnimation 0.5s ease';
                }, 10);
            }
        });
    });
});

// Reset all checkboxes function
function resetChecklist() {
    const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    saveCheckboxStates();
    
    // Show confirmation message
    const resetBtn = document.querySelector('.reset-btn');
    const originalText = resetBtn.textContent;
    resetBtn.textContent = '✓ Checklist Reset!';
    resetBtn.style.background = 'linear-gradient(135deg, #51cf66 0%, #37b24d 100%)';
    
    setTimeout(() => {
        resetBtn.textContent = originalText;
        resetBtn.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)';
    }, 2000);
}

// Save checkbox states to localStorage
function saveCheckboxStates() {
    const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
    const states = [];
    
    checkboxes.forEach(checkbox => {
        states.push(checkbox.checked);
    });
    
    localStorage.setItem('tomatoChecklistStates', JSON.stringify(states));
}

// Load checkbox states from localStorage
function loadCheckboxStates() {
    const savedStates = localStorage.getItem('tomatoChecklistStates');
    
    if (savedStates) {
        const states = JSON.parse(savedStates);
        const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
        
        checkboxes.forEach((checkbox, index) => {
            if (states[index] !== undefined) {
                checkbox.checked = states[index];
            }
        });
    }
}

// Add animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes checkAnimation {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
            background: #d1e7dd;
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const menuButtons = document.querySelectorAll('.menu-btn');
    const activeButton = document.querySelector('.menu-btn.active');
    const activeIndex = Array.from(menuButtons).indexOf(activeButton);
    
    // Left arrow key - previous section
    if (e.key === 'ArrowLeft' && activeIndex > 0) {
        menuButtons[activeIndex - 1].click();
    }
    
    // Right arrow key - next section
    if (e.key === 'ArrowRight' && activeIndex < menuButtons.length - 1) {
        menuButtons[activeIndex + 1].click();
    }
});

// Add scroll reveal animation for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards when they enter viewport
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card, .problem-card, .checklist-card, .timeline-item');
    cards.forEach(card => {
        observer.observe(card);
    });
});
