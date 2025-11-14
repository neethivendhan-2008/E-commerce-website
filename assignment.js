// app.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get references to the registration form and its fields
    const registerForm = document.getElementById('register-form');
    const regEmail = document.getElementById('reg-email');
    const regPassword = document.getElementById('reg-password');
    const regEmailError = document.getElementById('reg-email-error');
    const regPasswordError = document.getElementById('reg-password-error');

    // Hide the auth forms initially (assuming they'll be shown based on route/context)
    // We only show the dashboard section for demonstration
    // document.getElementById('auth-forms').style.display = 'block'; 
    document.getElementById('account-dashboard').style.display = 'block';
    
    // Initial content setup for the demo
    updateDashboardContent();

    // ===========================================
    // 2. FORM VALIDATION FUNCTION
    // ===========================================
    const validateRegistration = () => {
        let isValid = true;

        // Reset errors
        regEmailError.textContent = '';
        regPasswordError.textContent = '';

        // Email Validation (Basic Regex)
        const emailPattern = /\S+@\S+\.\S+/;
        if (!emailPattern.test(regEmail.value)) {
            regEmailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // Password Validation (Length and complexity hints)
        // Check length
        if (regPassword.value.length < 8) {
            regPasswordError.textContent = 'Password must be at least 8 characters long.';
            isValid = false;
        } 
        // Additional complexity check (e.g., must contain a number)
        else if (!/\d/.test(regPassword.value)) {
             regPasswordError.textContent = 'Password should contain at least one number.';
             isValid = false;
        }
        
        return isValid;
    };

    // ===========================================
    // 3. FORM SUBMISSION HANDLER
    // ===========================================
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the form from submitting normally

            if (validateRegistration()) {
                console.log('Client-side validation passed!');
                // Here, you would send the data to your Node.js/Express backend
                // using the fetch API, similar to the React example provided previously.
                
                // Example of a successful submission placeholder:
                alert('Registration submitted successfully! Waiting for server response...');
                // registerForm.reset(); // Clear the form on success
            } else {
                console.log('Client-side validation failed. Please check errors.');
            }
        });
    }

    // ===========================================
    // 4. DUMMY DATA / FEATURE DISPLAY (Feature 3)
    // ===========================================
    function updateDashboardContent() {
        const ordersList = document.getElementById('orders-list');
        const wishlist = document.getElementById('wishlist');

        // Example: Dynamically adding a new order
        const newOrder = document.createElement('li');
        newOrder.textContent = 'Order #1003 (Processing)';
        
        // Remove the empty state placeholder if it exists
        const emptyState = ordersList.querySelector('.empty-state');
        if (emptyState) {
            ordersList.removeChild(emptyState);
        }

        // Only add if we need to demonstrate new data
        if (!ordersList.querySelector('[data-order="1003"]')) {
             newOrder.setAttribute('data-order', '1003');
             ordersList.appendChild(newOrder);
        }

        // Example: Updating the wishlist count
        const wishlistItems = wishlist.querySelectorAll('li').length;
        console.log(`Current wishlist items: ${wishlistItems}`);
    }
});