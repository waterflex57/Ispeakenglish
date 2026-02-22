// Courses Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    if (!user.age || typeof user.age !== 'number') {
        alert('Please select your age first to manage courses.');
        window.location.href = 'profile.html';
        return;
    }
    
    // Wait a bit for lessons.js to load, then initialize
    setTimeout(() => {
        // Load all lessons and organize by category
        loadAllLessonsForAge(user.age);
        
        // Button handlers
        document.getElementById('select-all-btn').addEventListener('click', selectAllCourses);
        document.getElementById('deselect-all-btn').addEventListener('click', deselectAllCourses);
        document.getElementById('save-courses-btn').addEventListener('click', saveCoursePreferences);
    }, 100);
});

function loadAllLessonsForAge(age) {
    // Get all lessons that match this age
    const allLessons = getAllLessonsByAge(age);
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const enabledLessons = user.enabledLessons || [];
    
    // Group lessons by category
    const categories = {};
    allLessons.forEach(lesson => {
        const category = lesson.category || 'General';
        if (!categories[category]) {
            categories[category] = [];
        }
        categories[category].push(lesson);
    });
    
    // Display categories
    const categoriesContainer = document.getElementById('courses-categories');
    categoriesContainer.innerHTML = '';
    
    Object.keys(categories).sort().forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'course-category';
        
        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'category-header';
        categoryHeader.innerHTML = `
            <h3>${category}</h3>
            <span class="lesson-count">${categories[category].length} lessons</span>
        `;
        
        const lessonsGrid = document.createElement('div');
        lessonsGrid.className = 'courses-grid';
        
        categories[category].forEach(lesson => {
            const lessonCard = document.createElement('div');
            lessonCard.className = 'course-card';
            const isEnabled = enabledLessons.length === 0 || enabledLessons.includes(lesson.id);
            
            lessonCard.innerHTML = `
                <div class="course-checkbox">
                    <input type="checkbox" id="course-${lesson.id}" ${isEnabled ? 'checked' : ''} 
                           data-lesson-id="${lesson.id}">
                    <label for="course-${lesson.id}"></label>
                </div>
                <div class="course-info">
                    <div class="course-icon">${lesson.icon}</div>
                    <h4>${lesson.title}</h4>
                    <p>${lesson.description}</p>
                    <div class="course-meta">
                        <span class="course-level ${lesson.level}">${lesson.level}</span>
                        <span class="course-duration">${lesson.duration}</span>
                    </div>
                </div>
            `;
            
            lessonsGrid.appendChild(lessonCard);
        });
        
        categoryDiv.appendChild(categoryHeader);
        categoryDiv.appendChild(lessonsGrid);
        categoriesContainer.appendChild(categoryDiv);
    });
}

function selectAllCourses() {
    document.querySelectorAll('.course-card input[type="checkbox"]').forEach(cb => {
        cb.checked = true;
    });
}

function deselectAllCourses() {
    document.querySelectorAll('.course-card input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
}

function saveCoursePreferences() {
    const checkboxes = document.querySelectorAll('.course-card input[type="checkbox"]');
    const enabledLessons = [];
    
    checkboxes.forEach(cb => {
        if (cb.checked) {
            enabledLessons.push(cb.getAttribute('data-lesson-id'));
        }
    });
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        users[userIndex].enabledLessons = enabledLessons;
        const updatedUser = users[userIndex];
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        alert(`Saved! ${enabledLessons.length} courses are now enabled.`);
        window.location.href = 'lessons.html';
    }
}

function getAllLessonsByAge(age) {
    // Use the function from lessons.js (loaded globally)
    if (typeof window.generateLessonsForAge === 'function') {
        return window.generateLessonsForAge(age);
    }
    return [];
}
