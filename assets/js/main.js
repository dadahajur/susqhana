/*
  main.js
  Harrisburg SAP Solutions
  ---
  This script handles sitewide interactivity, including:
  1. Mobile Navigation Toggle: Shows/hides the main navigation on smaller screens.
  2. Contact Form Validation: Ensures required fields are filled correctly before submission.
*/

// Wait for the DOM to be fully loaded before running any scripts.
document.addEventListener('DOMContentLoaded', function() {
    
    console.log("DOM fully loaded and parsed. Initializing scripts.");

    /**
     * ------------------------------------------------------------------
     * 1. Mobile Navigation Toggle
     * ------------------------------------------------------------------
     * This function finds the hamburger menu button and the navigation list.
     * It adds a click event listener to toggle an 'active' class, which is
     * used by styles.css to show or hide the menu.
     */
    function initializeMobileMenu() {
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');

        // Check if the menu elements exist on the page
        if (menuToggle && navMenu) {
            console.log("Mobile menu elements found. Attaching event listener.");
            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                console.log("Menu toggle clicked. Nav menu 'active' class is now:", navMenu.classList.contains('active'));
            });
        } else {
            console.log("Mobile menu elements not found on this page.");
        }
    }

    /**
     * ------------------------------------------------------------------
     * 2. Contact Form Validation
     * ------------------------------------------------------------------
     * This function handles the validation for the contact form. It checks
     * for empty required fields and validates the email format before allowing
     * a submission (in a real scenario, this would be before sending data
     * to a server).
     */
    function initializeContactForm() {
        const form = document.getElementById('contact-form');
        const formMessage = document.getElementById('form-message');

        // Only run this code if the contact form exists on the page
        if (form && formMessage) {
            console.log("Contact form found. Attaching submit event listener.");

            form.addEventListener('submit', function(event) {
                // Prevent the form from submitting to the server immediately
                event.preventDefault();
                console.log("Form submission intercepted for validation.");

                // Clear previous messages
                formMessage.textContent = '';
                formMessage.className = '';

                // Get form field values and trim whitespace
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const message = document.getElementById('message').value.trim();
                // Company is optional, so we don't need to validate it for being empty.
                
                let errors = [];

                // --- Validation Checks ---
                if (name === '') {
                    errors.push('Full Name is required.');
                    console.log("Validation FAIL: Name is empty.");
                }

                if (email === '') {
                    errors.push('Email Address is required.');
                    console.log("Validation FAIL: Email is empty.");
                } else if (!isValidEmail(email)) {
                    errors.push('Please enter a valid email address.');
                    console.log("Validation FAIL: Email format is invalid.");
                }

                if (message === '') {
                    errors.push('Message is required.');
                    console.log("Validation FAIL: Message is empty.");
                }

                // --- Display Results ---
                if (errors.length > 0) {
                    // If there are errors, display them
                    formMessage.textContent = errors.join(' ');
                    formMessage.classList.add('error');
                    console.log("Form validation failed with errors:", errors);
                } else {
                    // If validation passes, show a success message
                    formMessage.textContent = 'Thank you for your message! We will get back to you shortly.';
                    formMessage.classList.add('success');
                    console.log("Form validation successful. Displaying success message.");
                    
                    // In a real-world application, you would now send the form data
                    // to a server using the fetch() API.
                    // For this static site, we will just log the data and reset the form.
                    console.log("Form Data:", { name, email, message });
                    form.reset();
                }
            });
        } else {
            console.log("Contact form not found on this page.");
        }
    }

    /**
     * Helper function to validate email format using a simple regular expression.
     * @param {string} email - The email string to validate.
     * @returns {boolean} - True if the email format is valid, false otherwise.
     */
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // --- Initialize all functions ---
    initializeMobileMenu();
    initializeContactForm();

});
