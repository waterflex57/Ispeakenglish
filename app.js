// Main Application JavaScript

// Check if user is logged in
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser && !window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
        window.location.href = 'index.html';
    }
    return currentUser ? JSON.parse(currentUser) : null;
}

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    
    // Auth pages logic
    if (document.getElementById('login-form')) {
        initializeAuth();
        populateAgeDropdown();
    }
    
    // Check if existing user needs age selection
    if (user && (!user.age || user.age === 'child' || user.age === 'teen' || user.age === 'adult')) {
        showAgeSelectionPopup(user);
    }
    
    // Dashboard logic
    if (document.getElementById('user-name')) {
        initializeDashboard(user);
    }
    
    // Profile logic
    if (document.getElementById('profile-name')) {
        initializeProfile(user);
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});

// Populate age dropdown with ages 1-40
function populateAgeDropdown() {
    const ageSelect = document.getElementById('register-age');
    if (!ageSelect) return;
    
    for (let i = 1; i <= 40; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i + (i === 1 ? ' year old' : ' years old');
        ageSelect.appendChild(option);
    }
}

// Show age selection popup for existing users
function showAgeSelectionPopup(user) {
    // Check if popup already shown today
    const lastPopup = localStorage.getItem('agePopupLastShown');
    const today = new Date().toDateString();
    if (lastPopup === today) return;
    
    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.id = 'age-selection-overlay';
    overlay.className = 'popup-overlay';
    overlay.innerHTML = `
        <div class="popup-modal">
            <h2>Please Select Your Exact Age</h2>
            <p>To provide you with the best learning experience, we need to know your exact age.</p>
            <div class="form-group">
                <label for="popup-age-select">Your Age:</label>
                <select id="popup-age-select" required>
                    <option value="">Select your age</option>
                </select>
            </div>
            <div class="popup-actions">
                <button class="btn btn-primary" id="save-age-btn">Save Age</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Populate age dropdown
    const ageSelect = document.getElementById('popup-age-select');
    for (let i = 1; i <= 40; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i + (i === 1 ? ' year old' : ' years old');
        if (user.age && parseInt(user.age) === i) {
            option.selected = true;
        }
        ageSelect.appendChild(option);
    }
    
    // Save age button
    document.getElementById('save-age-btn').addEventListener('click', function() {
        const selectedAge = parseInt(ageSelect.value);
        if (!selectedAge) {
            alert('Please select your age');
            return;
        }
        
        // Update user age
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
            users[userIndex].age = selectedAge;
            const updatedUser = users[userIndex];
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            localStorage.setItem('agePopupLastShown', today);
            
            overlay.remove();
            location.reload(); // Reload to show age-appropriate content
        }
    });
}

// Authentication
function initializeAuth() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const loginFormDiv = document.getElementById('login-form');
    const registerFormDiv = document.getElementById('register-form');
    const messageDiv = document.getElementById('auth-message');
    
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginFormDiv.style.display = 'none';
            registerFormDiv.style.display = 'block';
            messageDiv.className = 'message';
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerFormDiv.style.display = 'none';
            loginFormDiv.style.display = 'block';
            messageDiv.className = 'message';
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                showMessage(messageDiv, 'Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showMessage(messageDiv, 'Invalid email or password', 'error');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const age = parseInt(document.getElementById('register-age').value);
            
            if (!age || age < 1 || age > 40) {
                showMessage(messageDiv, 'Please select a valid age (1-40)', 'error');
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            if (users.find(u => u.email === email)) {
                showMessage(messageDiv, 'Email already registered', 'error');
                return;
            }
            
            const newUser = {
                id: Date.now().toString(),
                name: name,
                email: email,
                password: password,
                age: age,
                enabledLessons: [], // All lessons enabled by default
                level: 'Not Assessed',
                diagnosticScore: null,
                diagnosticTaken: false,
                lessonsCompleted: [],
                streak: 0,
                lastActivity: null,
                joined: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            
            showMessage(messageDiv, 'Account created successfully! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        });
    }
}

function showMessage(element, text, type) {
    element.textContent = text;
    element.className = `message ${type}`;
}

// Dashboard
function initializeDashboard(user) {
    if (!user) return;
    
    document.getElementById('user-name').textContent = user.name;
    
    // Update word of the day
    updateWordOfDay();
    
    // Update progress
    updateDashboardProgress(user);
    
    // Update diagnostic status
    const diagnosticStatus = document.getElementById('diagnostic-status');
    if (diagnosticStatus) {
        if (user.diagnosticTaken) {
            diagnosticStatus.textContent = 'Completed';
            diagnosticStatus.style.background = 'var(--success-color)';
        } else {
            diagnosticStatus.textContent = 'Not Started';
            diagnosticStatus.style.background = 'var(--warning-color)';
        }
    }
}

function updateWordOfDay() {
    const words = [
        { word: 'Serendipity', pronunciation: '/ˌserənˈdipitē/', definition: 'The occurrence of pleasant or beneficial things by chance.', example: 'Finding a $20 bill on the street was pure serendipity.' },
        { word: 'Eloquent', pronunciation: '/ˈeləkwənt/', definition: 'Fluent or persuasive in speaking or writing.', example: 'She gave an eloquent speech about the importance of education.' },
        { word: 'Perseverance', pronunciation: '/ˌpərsəˈvirəns/', definition: 'Persistence in doing something despite difficulty or delay.', example: 'His perseverance through adversity inspired everyone.' },
        { word: 'Ubiquitous', pronunciation: '/yo͞oˈbikwətəs/', definition: 'Present, appearing, or found everywhere.', example: 'Smartphones have become ubiquitous in modern society.' },
        { word: 'Meticulous', pronunciation: '/məˈtikyələs/', definition: 'Showing great attention to detail; very careful and precise.', example: 'She was meticulous in her preparation for the exam.' },
        { word: 'Ambiguous', pronunciation: '/amˈbigyo͞oəs/', definition: 'Open to more than one interpretation; having a double meaning.', example: 'The politician\'s statement was deliberately ambiguous.' },
        { word: 'Resilient', pronunciation: '/rəˈzilyənt/', definition: 'Able to withstand or recover quickly from difficult conditions.', example: 'Children are remarkably resilient and adapt quickly to change.' },
        { word: 'Enigmatic', pronunciation: '/ˌenəɡˈmatik/', definition: 'Difficult to interpret or understand; mysterious.', example: 'She had an enigmatic smile that left everyone guessing.' },
        { word: 'Eloquent', pronunciation: '/ˈeləkwənt/', definition: 'Fluent or persuasive in speaking or writing.', example: 'The professor delivered an eloquent lecture on Shakespeare.' },
        { word: 'Vibrant', pronunciation: '/ˈvībrənt/', definition: 'Full of energy and life; bright and striking.', example: 'The city has a vibrant arts and culture scene.' }
    ];
    
    // Get word of the day based on date
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const wordIndex = dayOfYear % words.length;
    const wordOfDay = words[wordIndex];
    
    document.getElementById('word-text').textContent = wordOfDay.word;
    document.getElementById('word-pronunciation').textContent = wordOfDay.pronunciation;
    document.getElementById('word-definition').textContent = wordOfDay.definition;
    document.getElementById('word-example').textContent = `"${wordOfDay.example}"`;
}

function updateDashboardProgress(user) {
    const levelDisplay = document.getElementById('level-display');
    const lessonsCompleted = document.getElementById('lessons-completed');
    const streakDays = document.getElementById('streak-days');
    
    if (levelDisplay) {
        levelDisplay.textContent = user.level || 'Not Assessed';
    }
    
    if (lessonsCompleted) {
        lessonsCompleted.textContent = user.lessonsCompleted ? user.lessonsCompleted.length : 0;
    }
    
    if (streakDays) {
        streakDays.textContent = user.streak || 0;
    }
}

// Profile
function initializeProfile(user) {
    if (!user) return;
    
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('profile-level').textContent = user.level || 'Not Assessed';
    document.getElementById('profile-score').textContent = user.diagnosticScore !== null ? user.diagnosticScore : 'Not Taken';
    document.getElementById('profile-lessons').textContent = user.lessonsCompleted ? user.lessonsCompleted.length : 0;
    document.getElementById('profile-streak').textContent = user.streak ? `${user.streak} days` : '0 days';
    
    // Add age display if available
    if (user.age) {
        const statsList = document.querySelector('.stats-list');
        if (statsList && !document.getElementById('profile-age')) {
            const ageItem = document.createElement('div');
            ageItem.className = 'stat-item';
            ageItem.id = 'profile-age';
            const ageDisplay = typeof user.age === 'number' ? `${user.age} years old` : 
                              (user.age === 'child' ? 'Child (6-12)' : user.age === 'teen' ? 'Teenager (13-17)' : 'Adult (18+)');
            ageItem.innerHTML = `
                <span class="stat-label">Age:</span>
                <span class="stat-value">${ageDisplay}</span>
            `;
            statsList.appendChild(ageItem);
        }
    }
    
    if (user.joined) {
        const joinDate = new Date(user.joined);
        document.getElementById('profile-joined').textContent = joinDate.toLocaleDateString();
    }
    
    // Update achievements
    updateAchievements(user);
}

function updateAchievements(user) {
    const achievementsList = document.getElementById('achievements-list');
    if (!achievementsList) return;
    
    const achievements = [
        { id: 'first-login', name: 'Welcome!', icon: '👋', unlocked: true },
        { id: 'diagnostic', name: 'Test Taker', icon: '🎯', unlocked: user.diagnosticTaken || false },
        { id: 'lesson-1', name: 'First Lesson', icon: '📚', unlocked: (user.lessonsCompleted && user.lessonsCompleted.length > 0) || false },
        { id: 'lesson-5', name: 'Scholar', icon: '🎓', unlocked: (user.lessonsCompleted && user.lessonsCompleted.length >= 5) || false },
        { id: 'streak-7', name: 'Dedicated', icon: '🔥', unlocked: (user.streak && user.streak >= 7) || false },
        { id: 'advanced', name: 'Expert', icon: '⭐', unlocked: user.level === 'Advanced' || false }
    ];
    
    achievementsList.innerHTML = '';
    achievements.forEach(achievement => {
        const badge = document.createElement('div');
        badge.className = `achievement-badge ${achievement.unlocked ? 'unlocked' : ''}`;
        badge.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
        `;
        achievementsList.appendChild(badge);
    });
}
