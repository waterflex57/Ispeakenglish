// Lessons JavaScript - Age-based lesson system

// Lesson templates organized by age groups
const lessonTemplates = {
    // Ages 1-5: Toddler/Early Preschool
    '1-5': [
        { title: 'Alphabet Fun', category: 'Alphabet', icon: '🔤', level: 'beginner', duration: '10 min' },
        { title: 'Counting 1-10', category: 'Numbers', icon: '🔢', level: 'beginner', duration: '10 min' },
        { title: 'Animal Sounds', category: 'Animals', icon: '🐶', level: 'beginner', duration: '10 min' },
        { title: 'Colors Discovery', category: 'Colors', icon: '🌈', level: 'beginner', duration: '10 min' },
        { title: 'Body Parts', category: 'Body', icon: '👶', level: 'beginner', duration: '10 min' },
        { title: 'Simple Greetings', category: 'Social', icon: '👋', level: 'beginner', duration: '10 min' },
        { title: 'Family Members', category: 'Family', icon: '👨‍👩‍👧', level: 'beginner', duration: '10 min' },
        { title: 'Weather Words', category: 'Weather', icon: '☀️', level: 'beginner', duration: '10 min' },
        { title: 'Food Names', category: 'Food', icon: '🍎', level: 'beginner', duration: '10 min' },
        { title: 'Toys and Games', category: 'Toys', icon: '🧸', level: 'beginner', duration: '10 min' },
        { title: 'Shapes Recognition', category: 'Shapes', icon: '🔷', level: 'beginner', duration: '10 min' },
        { title: 'Opposites: Big/Small', category: 'Concepts', icon: '📏', level: 'beginner', duration: '10 min' },
        { title: 'Action Words', category: 'Actions', icon: '🏃', level: 'beginner', duration: '10 min' },
        { title: 'Daily Routine', category: 'Routine', icon: '🌙', level: 'beginner', duration: '10 min' },
        { title: 'Emotions', category: 'Emotions', icon: '😊', level: 'beginner', duration: '10 min' },
        { title: 'Transportation', category: 'Transport', icon: '🚗', level: 'beginner', duration: '10 min' },
        { title: 'Nature Words', category: 'Nature', icon: '🌳', level: 'beginner', duration: '10 min' },
        { title: 'Sing Along', category: 'Music', icon: '🎵', level: 'beginner', duration: '10 min' },
        { title: 'Rhyming Words', category: 'Phonics', icon: '🎼', level: 'beginner', duration: '10 min' },
        { title: 'Story Time', category: 'Stories', icon: '📖', level: 'beginner', duration: '15 min' },
        { title: 'Building Vocabulary', category: 'Vocabulary', icon: '📚', level: 'beginner', duration: '10 min' },
        { title: 'Following Directions', category: 'Instructions', icon: '👂', level: 'beginner', duration: '10 min' }
    ],
    // Ages 6-10: Early Elementary
    '6-10': [
        { title: 'Phonics Basics', category: 'Reading', icon: '📖', level: 'beginner', duration: '15 min' },
        { title: 'Simple Sentences', category: 'Grammar', icon: '📝', level: 'beginner', duration: '15 min' },
        { title: 'Numbers 1-100', category: 'Math', icon: '🔢', level: 'beginner', duration: '15 min' },
        { title: 'Common Nouns', category: 'Vocabulary', icon: '📚', level: 'beginner', duration: '15 min' },
        { title: 'Present Tense', category: 'Grammar', icon: '⏱️', level: 'beginner', duration: '15 min' },
        { title: 'Reading Comprehension', category: 'Reading', icon: '📖', level: 'beginner', duration: '20 min' },
        { title: 'Writing Sentences', category: 'Writing', icon: '✍️', level: 'beginner', duration: '20 min' },
        { title: 'Spelling Practice', category: 'Spelling', icon: '✏️', level: 'beginner', duration: '15 min' },
        { title: 'Question Words', category: 'Grammar', icon: '❓', level: 'beginner', duration: '15 min' },
        { title: 'Telling Time', category: 'Time', icon: '⏰', level: 'beginner', duration: '15 min' },
        { title: 'Descriptive Words', category: 'Adjectives', icon: '📝', level: 'beginner', duration: '15 min' },
        { title: 'Plural Forms', category: 'Grammar', icon: '📚', level: 'beginner', duration: '15 min' },
        { title: 'Simple Stories', category: 'Reading', icon: '📖', level: 'beginner', duration: '20 min' },
        { title: 'Daily Activities', category: 'Vocabulary', icon: '🏃', level: 'beginner', duration: '15 min' },
        { title: 'Weather Vocabulary', category: 'Science', icon: '🌤️', level: 'beginner', duration: '15 min' },
        { title: 'Animal Habitats', category: 'Science', icon: '🦁', level: 'beginner', duration: '15 min' },
        { title: 'Basic Conversation', category: 'Speaking', icon: '💬', level: 'beginner', duration: '20 min' },
        { title: 'Days and Months', category: 'Calendar', icon: '📅', level: 'beginner', duration: '15 min' },
        { title: 'Prepositions', category: 'Grammar', icon: '📍', level: 'beginner', duration: '15 min' },
        { title: 'Action Verbs', category: 'Grammar', icon: '🏃', level: 'beginner', duration: '15 min' },
        { title: 'Writing Stories', category: 'Writing', icon: '✍️', level: 'beginner', duration: '20 min' },
        { title: 'Understanding Context', category: 'Comprehension', icon: '🧠', level: 'beginner', duration: '20 min' },
        { title: 'Synonyms and Antonyms', category: 'Vocabulary', icon: '🔄', level: 'beginner', duration: '15 min' },
        { title: 'Listening Practice', category: 'Listening', icon: '👂', level: 'beginner', duration: '20 min' }
    ],
    // Ages 11-15: Middle School
    '11-15': [
        { title: 'Complex Sentences', category: 'Grammar', icon: '📝', level: 'intermediate', duration: '20 min' },
        { title: 'Past Tense Verbs', category: 'Grammar', icon: '⏮️', level: 'intermediate', duration: '20 min' },
        { title: 'Future Tense', category: 'Grammar', icon: '⏭️', level: 'intermediate', duration: '20 min' },
        { title: 'Essay Writing Basics', category: 'Writing', icon: '✍️', level: 'intermediate', duration: '25 min' },
        { title: 'Reading Analysis', category: 'Reading', icon: '🔍', level: 'intermediate', duration: '25 min' },
        { title: 'Idioms and Expressions', category: 'Idioms', icon: '💬', level: 'intermediate', duration: '20 min' },
        { title: 'Advanced Vocabulary', category: 'Vocabulary', icon: '📚', level: 'intermediate', duration: '20 min' },
        { title: 'Paragraph Structure', category: 'Writing', icon: '📄', level: 'intermediate', duration: '25 min' },
        { title: 'Phrasal Verbs', category: 'Grammar', icon: '🔤', level: 'intermediate', duration: '25 min' },
        { title: 'Conditional Sentences', category: 'Grammar', icon: '🔀', level: 'intermediate', duration: '25 min' },
        { title: 'Debate and Discussion', category: 'Speaking', icon: '💭', level: 'intermediate', duration: '30 min' },
        { title: 'Research Skills', category: 'Research', icon: '🔬', level: 'intermediate', duration: '30 min' },
        { title: 'Formal vs Informal', category: 'Style', icon: '👔', level: 'intermediate', duration: '20 min' },
        { title: 'Literary Devices', category: 'Literature', icon: '📚', level: 'intermediate', duration: '25 min' },
        { title: 'Peer Review', category: 'Writing', icon: '👥', level: 'intermediate', duration: '30 min' },
        { title: 'Public Speaking', category: 'Speaking', icon: '🎤', level: 'intermediate', duration: '30 min' },
        { title: 'Reading Strategies', category: 'Reading', icon: '📖', level: 'intermediate', duration: '25 min' },
        { title: 'Word Formation', category: 'Grammar', icon: '🔤', level: 'intermediate', duration: '20 min' },
        { title: 'Academic Vocabulary', category: 'Vocabulary', icon: '🎓', level: 'intermediate', duration: '25 min' },
        { title: 'Creative Writing', category: 'Writing', icon: '✍️', level: 'intermediate', duration: '30 min' },
        { title: 'Listening Comprehension', category: 'Listening', icon: '🎧', level: 'intermediate', duration: '25 min' },
        { title: 'Grammar Review', category: 'Grammar', icon: '📝', level: 'intermediate', duration: '25 min' },
        { title: 'Vocabulary Building', category: 'Vocabulary', icon: '📚', level: 'intermediate', duration: '20 min' },
        { title: 'Text Analysis', category: 'Reading', icon: '🔍', level: 'intermediate', duration: '30 min' }
    ],
    // Ages 16-25: High School/College
    '16-25': [
        { title: 'Academic Essay Writing', category: 'Writing', icon: '📝', level: 'advanced', duration: '40 min' },
        { title: 'Advanced Grammar', category: 'Grammar', icon: '📚', level: 'advanced', duration: '30 min' },
        { title: 'Research Paper Writing', category: 'Research', icon: '📄', level: 'advanced', duration: '45 min' },
        { title: 'Critical Analysis', category: 'Analysis', icon: '🔍', level: 'advanced', duration: '40 min' },
        { title: 'Business English', category: 'Business', icon: '💼', level: 'advanced', duration: '35 min' },
        { title: 'Professional Communication', category: 'Communication', icon: '📧', level: 'advanced', duration: '35 min' },
        { title: 'Advanced Vocabulary', category: 'Vocabulary', icon: '📚', level: 'advanced', duration: '30 min' },
        { title: 'Formal Presentations', category: 'Speaking', icon: '🎤', level: 'advanced', duration: '40 min' },
        { title: 'Literary Analysis', category: 'Literature', icon: '📖', level: 'advanced', duration: '45 min' },
        { title: 'SAT/ACT Prep', category: 'Test Prep', icon: '📊', level: 'advanced', duration: '45 min' },
        { title: 'Academic Research', category: 'Research', icon: '🔬', level: 'advanced', duration: '50 min' },
        { title: 'Advanced Idioms', category: 'Idioms', icon: '💬', level: 'advanced', duration: '30 min' },
        { title: 'Writing for Media', category: 'Media', icon: '📰', level: 'advanced', duration: '40 min' },
        { title: 'Academic Style Guide', category: 'Style', icon: '📋', level: 'advanced', duration: '35 min' },
        { title: 'Negotiation Skills', category: 'Business', icon: '🤝', level: 'advanced', duration: '40 min' },
        { title: 'Technical Writing', category: 'Technical', icon: '⚙️', level: 'advanced', duration: '45 min' },
        { title: 'Interview Preparation', category: 'Career', icon: '💼', level: 'advanced', duration: '40 min' },
        { title: 'Advanced Reading', category: 'Reading', icon: '📖', level: 'advanced', duration: '45 min' },
        { title: 'Writing for Publication', category: 'Writing', icon: '✍️', level: 'advanced', duration: '50 min' },
        { title: 'Cultural Context', category: 'Culture', icon: '🌍', level: 'advanced', duration: '35 min' },
        { title: 'Debate Skills', category: 'Speaking', icon: '💭', level: 'advanced', duration: '40 min' },
        { title: 'Professional Email', category: 'Communication', icon: '📧', level: 'advanced', duration: '30 min' },
        { title: 'Advanced Literature', category: 'Literature', icon: '📚', level: 'advanced', duration: '45 min' },
        { title: 'Writing Workshop', category: 'Writing', icon: '✍️', level: 'advanced', duration: '50 min' }
    ],
    // Ages 26-40: Adult Professional
    '26-40': [
        { title: 'Professional Writing', category: 'Business', icon: '💼', level: 'advanced', duration: '40 min' },
        { title: 'Executive Communication', category: 'Communication', icon: '📊', level: 'advanced', duration: '40 min' },
        { title: 'Business Presentations', category: 'Presentations', icon: '📈', level: 'advanced', duration: '45 min' },
        { title: 'Contract Language', category: 'Legal', icon: '📋', level: 'advanced', duration: '50 min' },
        { title: 'Professional Networking', category: 'Business', icon: '🤝', level: 'advanced', duration: '40 min' },
        { title: 'Leadership Communication', category: 'Leadership', icon: '👔', level: 'advanced', duration: '45 min' },
        { title: 'Report Writing', category: 'Business', icon: '📄', level: 'advanced', duration: '50 min' },
        { title: 'Cross-Cultural Communication', category: 'Culture', icon: '🌍', level: 'advanced', duration: '45 min' },
        { title: 'Technical Documentation', category: 'Technical', icon: '⚙️', level: 'advanced', duration: '50 min' },
        { title: 'Proposal Writing', category: 'Business', icon: '📝', level: 'advanced', duration: '50 min' },
        { title: 'Media Relations', category: 'Media', icon: '📰', level: 'advanced', duration: '45 min' },
        { title: 'Grant Writing', category: 'Writing', icon: '✍️', level: 'advanced', duration: '55 min' },
        { title: 'Public Relations', category: 'PR', icon: '📢', level: 'advanced', duration: '45 min' },
        { title: 'Strategic Communication', category: 'Business', icon: '🎯', level: 'advanced', duration: '50 min' },
        { title: 'Content Writing', category: 'Writing', icon: '✍️', level: 'advanced', duration: '45 min' },
        { title: 'Advanced Negotiation', category: 'Business', icon: '🤝', level: 'advanced', duration: '50 min' },
        { title: 'Crisis Communication', category: 'Communication', icon: '🚨', level: 'advanced', duration: '45 min' },
        { title: 'Training Materials', category: 'Training', icon: '📚', level: 'advanced', duration: '50 min' },
        { title: 'Policy Writing', category: 'Writing', icon: '📋', level: 'advanced', duration: '55 min' },
        { title: 'Executive Summaries', category: 'Business', icon: '📊', level: 'advanced', duration: '40 min' },
        { title: 'Business Case Studies', category: 'Analysis', icon: '📈', level: 'advanced', duration: '50 min' },
        { title: 'Professional Editing', category: 'Writing', icon: '✏️', level: 'advanced', duration: '45 min' },
        { title: 'Conference Speaking', category: 'Speaking', icon: '🎤', level: 'advanced', duration: '50 min' },
        { title: 'Advanced Business English', category: 'Business', icon: '💼', level: 'advanced', duration: '45 min' }
    ]
};

// Generate lessons for a specific age
function generateLessonsForAge(age) {
    let ageGroup;
    if (age >= 1 && age <= 5) ageGroup = '1-5';
    else if (age >= 6 && age <= 10) ageGroup = '6-10';
    else if (age >= 11 && age <= 15) ageGroup = '11-15';
    else if (age >= 16 && age <= 25) ageGroup = '16-25';
    else if (age >= 26 && age <= 40) ageGroup = '26-40';
    else ageGroup = '16-25'; // Default
    
    const templates = lessonTemplates[ageGroup] || [];
    return templates.map((template, index) => ({
        id: `age-${age}-lesson-${index + 1}`,
        title: template.title,
        category: template.category,
        icon: template.icon,
        level: template.level,
        duration: template.duration,
        age: age,
        type: 'standardized',
        description: `Learn ${template.title.toLowerCase()} - Perfect for age ${age}!`
    }));
}

// Get all lessons filtered by user age and enabled courses
function getUserLessons() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || !user.age) return [];
    
    const allLessons = generateLessonsForAge(user.age);
    const enabledLessons = user.enabledLessons || [];
    
    // If no enabled lessons, show all by default
    if (enabledLessons.length === 0) {
        return allLessons;
    }
    
    // Filter by enabled lessons
    return allLessons.filter(lesson => enabledLessons.includes(lesson.id));
}

document.addEventListener('DOMContentLoaded', function() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    if (!user.age || typeof user.age !== 'number') {
        alert('Please select your age first to view lessons.');
        window.location.href = 'profile.html';
        return;
    }
    
    displayLessons();
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('type-filter')) return;
            
            filterButtons.forEach(b => {
                if (!b.classList.contains('type-filter')) {
                    b.classList.remove('active');
                }
            });
            this.classList.add('active');
            const level = this.getAttribute('data-level');
            displayLessons(level);
        });
    });
});

function displayLessons(filterLevel = 'all') {
    const lessonsGrid = document.getElementById('lessons-grid');
    const noLessons = document.getElementById('no-lessons');
    
    // Get lessons for user's age
    let lessons = getUserLessons();
    
    // Filter by level if specified
    if (filterLevel !== 'all') {
        lessons = lessons.filter(lesson => lesson.level === filterLevel);
    }
    
    if (lessons.length === 0) {
        lessonsGrid.style.display = 'none';
        noLessons.style.display = 'block';
        return;
    }
    
    lessonsGrid.style.display = 'grid';
    noLessons.style.display = 'none';
    
    // Get user's completed lessons
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const completedLessons = user && user.lessonsCompleted ? user.lessonsCompleted : [];
    
    // Group by category
    const categories = {};
    lessons.forEach(lesson => {
        if (!categories[lesson.category]) {
            categories[lesson.category] = [];
        }
        categories[lesson.category].push(lesson);
    });
    
    // Clear grid
    lessonsGrid.innerHTML = '';
    
    // Display by category
    Object.keys(categories).sort().forEach(category => {
        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'lessons-category-header';
        categoryHeader.innerHTML = `<h3>${category}</h3>`;
        lessonsGrid.appendChild(categoryHeader);
        
        categories[category].forEach(lesson => {
            const lessonCard = document.createElement('a');
            lessonCard.href = '#';
            lessonCard.className = 'lesson-card';
            lessonCard.addEventListener('click', function(e) {
                e.preventDefault();
                startLesson(lesson.id);
            });
            
            const isCompleted = completedLessons.includes(lesson.id);
            
            lessonCard.innerHTML = `
                <div class="lesson-header">
                    <div class="lesson-icon">${lesson.icon}</div>
                    <span class="lesson-level ${lesson.level}">${lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1)}</span>
                </div>
                <h3>${lesson.title}</h3>
                <p class="lesson-description">${lesson.description}</p>
                <div class="lesson-meta">
                    <span>${lesson.duration}</span>
                    ${isCompleted ? '<span class="completed-badge">✓ Completed</span>' : '<span>Not Started</span>'}
                </div>
            `;
            
            lessonsGrid.appendChild(lessonCard);
        });
    });
}

function startLesson(lessonId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    // For now, just mark as completed (you can expand this to actual lesson content)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        if (!users[userIndex].lessonsCompleted) {
            users[userIndex].lessonsCompleted = [];
        }
        
        if (!users[userIndex].lessonsCompleted.includes(lessonId)) {
            users[userIndex].lessonsCompleted.push(lessonId);
            const updatedUser = users[userIndex];
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            
            alert('Lesson completed! Great job! 🎉');
            const activeLevel = document.querySelector('.filter-btn.active:not(.type-filter)')?.getAttribute('data-level') || 'all';
            displayLessons(activeLevel);
        } else {
            alert('You have already completed this lesson!');
        }
    }
}

// Export for use in courses.js
if (typeof window !== 'undefined') {
    window.generateLessonsForAge = generateLessonsForAge;
}
