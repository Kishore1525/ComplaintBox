// PSNA College Complaint Box - Login JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.querySelector('.login-btn');
    const forgotLink = document.querySelector('.forgot-link');
    
    // Set loading state
    function setLoadingState(isLoading) {
        if (isLoading) {
            loginBtn.innerHTML = 'Logging in...';
            loginBtn.disabled = true;
        } else {
            loginBtn.innerHTML = 'Login to Dashboard';
            loginBtn.disabled = false;
        }
    }
    
    // Show message
    function showMessage(message, type = 'info') {
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            warning: '#ff9800',
            info: '#2196F3'
        };
        messageDiv.style.background = colors[type] || colors.info;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (!email || !password) {
            showMessage('Please fill in all fields!', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address!', 'error');
            return;
        }
        
        setLoadingState(true);
        
        // Simulate login process
        setTimeout(function() {
            showMessage('Login successful! Redirecting...', 'success');
            
            // Redirect to complaint form
            setTimeout(function() {
                window.location.href = 'complaint.html';
            }, 2000);
            
            setLoadingState(false);
        }, 2000);
    });
    
    // Forgot password
    forgotLink.addEventListener('click', function(e) {
        e.preventDefault();
        const email = prompt('Please enter your college email to reset password:');
        if (email && isValidEmail(email)) {
            showMessage('Password reset link sent to your email!', 'success');
        } else if (email) {
            showMessage('Please enter a valid email address!', 'error');
        }
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});