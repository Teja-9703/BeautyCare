// Page Navigation Function
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Default to Home page on load
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = e.target[0].value;
        const email = e.target[1].value;
        const phone = e.target[2].value;
        const message = e.target[3].value;
        
        // Simple validation
        if (name && email && phone && message) {
            // Show success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: #4caf50;
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
            `;
            successMsg.textContent = '✓ Thank you! We will contact you soon.';
            document.body.appendChild(successMsg);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 5000);
            
            // Reset form
            contactForm.reset();
        } else {
            alert('Please fill in all fields!');
        }
    });
}

// Add smooth scrolling for navigation
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
    });
});

// Keyboard navigation (optional feature)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Home') {
        showPage('home');
    } else if (e.key === 'End') {
        showPage('contact');
    }
});
