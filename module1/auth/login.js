document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const roleTabs = document.querySelectorAll('.tab');
    const registerLink = document.getElementById('registerLink');
    const roleInfo = document.getElementById('roleInfo');
    
    let selectedRole = 'admin'; // Matches your HTML 'active' tab

    // 1. Role Selection Logic
    if (roleTabs.length > 0) {
        roleTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                roleTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                selectedRole = tab.getAttribute('data-role');

                if (selectedRole === 'resident') {
                    if (registerLink) registerLink.style.display = 'block';
                    if (roleInfo) roleInfo.innerText = "Residents must be verified by the admin before full access is granted.";
                } else {
                    if (registerLink) registerLink.style.display = 'none';
                    if (roleInfo) roleInfo.innerText = "Admin/Staff/BHW accounts are pre-created. Contact the Barangay Secretary for access.";
                }
            });
        });
    }

    // 2. Login Submission Logic
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailField = document.getElementById('email');
            const passwordField = document.getElementById('password');

            if (emailField.value && passwordField.value) {
                console.log(`Redirecting to: ${selectedRole}.html`);

                if (selectedRole === 'admin') {
                    window.location.href = 'admin.html'; 
                } else {
                    window.location.href = 'resident.html'; // Matches your updated HTML filename
                }
            } else {
                alert("Please enter valid credentials.");
            }
        });
    }

    // 3. Password Toggle (With Safety Check)
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password'); 

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            // Optional: Toggle the icon from eye to eye-slash
            togglePassword.innerText = type === 'password' ? '👁️' : '🙈';
        });
    }
});