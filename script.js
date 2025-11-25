// --- UTILITY FUNCTIONS ---

// Simple validation function for email format
const isValidEmail = (email) => {
    // Regex for basic email validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Validation function for password rules
const isValidPassword = (password) => {
    // Min 8 characters, one capital, one special, one number
    const minLength = /(?=.{8,})/;
    const capitalLetter = /(?=.*[A-Z])/;
    const specialChar = /(?=.*[!@#$%^&*()_+={}\[\]:;"'<>,.?\/\\|~`])/;
    const number = /(?=.*\d)/;
    const lowerCase = /(?=.*[a-z])/; // Normal alphabet included
    return minLength.test(password) && capitalLetter.test(password) && specialChar.test(password) && number.test(password) && lowerCase.test(password);
};

// Global function to populate the country dropdown
function populateCountries() {
    const countrySelect = document.getElementById('country');
    if (!countrySelect) return;

    // A curated list of countries for demonstration
    const countries = [
        "United States", "Canada", "United Kingdom", "Australia", "India",
        "Germany", "France", "Japan", "Brazil", "South Africa", "Nigeria"
    ];

    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country.toLowerCase().replace(/\s/g, '-');
        option.textContent = country;
        countrySelect.appendChild(option);
    });
}


// --- FORM SUBMISSION HANDLERS ---

// Handles Login Form Submission
const handleLogin = (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const emailError = document.getElementById('login-email-error');
    const passwordError = document.getElementById('login-password-error');
    
    // Clear previous errors
    emailError.textContent = '';
    passwordError.textContent = '';

    let isValid = true;

    // 1. Email Validation
    if (!isValidEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // 2. Simple Password Check (just checking it's not empty for login)
    if (passwordInput.value.length === 0) {
        passwordError.textContent = 'Password cannot be empty.';
        isValid = false;
    }

    if (isValid) {
        // **SUCCESSFUL LOGIN**
        const email = emailInput.value;
        let userName = email.substring(0, email.indexOf('@'));
        // Simple capitalization and space replacement for display name
        userName = userName.replace(/[^a-zA-Z]/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        
        // Store user details in localStorage
        localStorage.setItem('ztoryUserName', userName.trim());
        localStorage.setItem('ztoryUserEmail', email);
        
        // **For a more complete profile page, also store other details if available from registration**
        localStorage.setItem('ztoryUserFirstName', 'Guest'); // Default value for demo
        localStorage.setItem('ztoryUserLastName', 'User');   // Default value for demo

        alert('Login Successful! Redirecting to Ztory Home.');
        window.location.href = 'home.html';
    }
};

// Handles Register Form Submission
const handleRegister = (e) => {
    e.preventDefault();

    const firstNameInput = document.getElementById('first-name');
    const emailInput = document.getElementById('reg-email');
    const passwordInput = document.getElementById('reg-password');
    const dobInput = document.getElementById('dob');
    const countryInput = document.getElementById('country');

    const firstNameError = document.getElementById('first-name-error');
    const emailError = document.getElementById('reg-email-error');
    const passwordError = document.getElementById('reg-password-error');

    // Clear previous errors
    firstNameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';

    let isValid = true;

    // 1. First Name Validation (more than 2 letters)
    if (firstNameInput.value.length <= 2) {
        firstNameError.textContent = 'First Name must be more than 2 characters.';
        isValid = false;
    }

    // 2. Email Validation
    if (!isValidEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // 3. Password Validation (complex rules)
    if (!isValidPassword(passwordInput.value)) {
        passwordError.textContent = 'Password requires 8+ chars, 1 capital, 1 number, and 1 special char.';
        isValid = false;
    }

    if (isValid) {
        // **SUCCESSFUL REGISTRATION**
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        console.log('Registration Data:', data);
        alert('Registration Successful! Please log in to continue.');
        window.location.href = 'index.html'; // Redirect to login
    }
};

// Handles Password Reset Form Submission
const handleReset = (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('reset-email');
    
    if (isValidEmail(emailInput.value)) {
        alert(`A password reset link has been sent to ${emailInput.value}.`);
        window.location.href = 'index.html'; // Redirect to login
    } else {
        alert('Please enter a valid email to reset your password.');
    }
};


// --- HOME PAGE LOGIC ---

const sampleBooks = [
    { title: "The Silent Reader", author: "A. B. Johnson", genre: "Mystery", rating: 4.5, cover: "book1.jpg" },
    { title: "Cosmic Drift", author: "E. S. Kalani", genre: "Sci-Fi", rating: 4.8, cover: "book2.jpg" },
    { title: "Whispers of Eldoria", author: "R. A. Moore", genre: "Fantasy", rating: 4.1, cover: "book3.jpg" },
    { title: "A Life in Beige", author: "C. D. Writer", genre: "Fiction", rating: 3.9, cover: "book4.jpg" },
    { title: "The Inventor's Paradox", author: "L. J. Chen", genre: "Sci-Fi", rating: 4.7, cover: "book5.jpg" },
];

function displayWelcomeHeader() {
    const userName = localStorage.getItem('ztoryUserName') || 'Guest';
    const headerTitle = document.querySelector('.home-header h2');
    if(headerTitle) {
        // Replace the placeholder with the actual user name
        headerTitle.innerHTML = headerTitle.innerHTML.replace('[User\'s Name]', userName);
    }
}

function displaySampleBooks() {
    const bookGrid = document.querySelector('.book-cards-grid');
    if (!bookGrid) return; // Only run on home.html

    document.body.classList.add('home-page');
    displayWelcomeHeader(); 

    bookGrid.innerHTML = ''; // Clear existing content

    sampleBooks.forEach(book => {
        const card = document.createElement('div');
        card.classList.add('book-card');
        
        const coverURL = `https://picsum.photos/220/280?random=${Math.floor(Math.random() * 100)}`;

        card.innerHTML = `
            <img src="${coverURL}" alt="Cover of ${book.title}" class="book-cover">
            <div class="book-info">
                <h4 class="book-title">${book.title}</h4>
                <p class="book-author">by ${book.author}</p>
                <p class="book-rating">Rating: **${book.rating} / 5**</p>
                <button class="btn primary-btn add-to-shelf" data-title="${book.title}">+ Add to Shelf</button>
                <span class="book-review">Leave a Review</span>
            </div>
        `;
        bookGrid.appendChild(card);
    });

    bookGrid.querySelectorAll('.add-to-shelf').forEach(button => {
        button.addEventListener('click', (e) => {
            const title = e.target.getAttribute('data-title');
            alert(`"${title}" has been added to your shelf!`);
        });
    });
}

// *** UPDATED: Populates the Profile Page (profile.html) ***
function populateProfilePage() {
    const profileDetailsDiv = document.getElementById('profile-details');
    if (!profileDetailsDiv) return; // Only run on profile.html

    const userName = localStorage.getItem('ztoryUserName') || 'N/A';
    const userEmail = localStorage.getItem('ztoryUserEmail') || 'N/A';
    const userFirstName = localStorage.getItem('ztoryUserFirstName') || 'N/A'; 
    const userLastName = localStorage.getItem('ztoryUserLastName') || 'N/A';
    
    profileDetailsDiv.innerHTML = `
        <div class="profile-group">
            <label>Full Name:</label>
            <p>${userFirstName} ${userLastName}</p>
        </div>
        <div class="profile-group">
            <label>Username (Derived):</label>
            <p>${userName}</p>
        </div>
        <div class="profile-group">
            <label>Email Address:</label>
            <p>${userEmail}</p>
        </div>
        <div class="profile-group">
            <label>Membership Status:</label>
            <p>Free Tier</p>
        </div>
        <div class="profile-group">
            <label>Member Since:</label>
            <p>October 2025 (Demo)</p>
        </div>
    `;
}

// Handles Logout functionality (Clears localStorage)
const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('ztoryUserName');
    localStorage.removeItem('ztoryUserEmail');
    localStorage.removeItem('ztoryUserFirstName');
    localStorage.removeItem('ztoryUserLastName');
    
    alert('Logging out. See you soon!');
    window.location.href = 'index.html';
};


// --- EVENT LISTENERS INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const resetForm = document.getElementById('reset-form');
    const logoutBtn = document.getElementById('logout-btn');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (resetForm) {
        resetForm.addEventListener('submit', handleReset);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});