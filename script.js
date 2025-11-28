document.addEventListener('DOMContentLoaded', function () {
    // --- Function to handle toggling visibility ---
    function setupPasswordToggle(toggleId, inputId) {
        const toggle = document.getElementById(toggleId);
        const input = document.getElementById(inputId);

        if (toggle && input) {
            toggle.addEventListener('click', function () {
                // Toggle the type attribute
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                
                // Toggle the icon (using simple text characters for demo)
                this.textContent = (type === 'password' ? '👁' : '🔒'); 
                // Or: this.classList.toggle('active'); to change styles
            });
        }
    }

    // --- Setup for Login Page (index.html) ---
    setupPasswordToggle('togglePassword', 'password');

    // --- Setup for Create Account Page (create-account.html) ---
    setupPasswordToggle('togglePasswordSignup', 'password_signup');
    setupPasswordToggle('toggleConfirmPassword', 'confirmPassword_signup');
});