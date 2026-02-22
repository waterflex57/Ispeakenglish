// Lesson Page JavaScript

const lessonContent = {
    // Interactive Lessons
    'interactive-basic-greetings': {
        type: 'interactive',
        title: 'Basic Greetings - Interactive',
        sections: [
            {
                type: 'intro',
                content: '<h2>Welcome to Basic Greetings!</h2><p>Learn how to greet people in English through interactive exercises.</p>'
            },
            {
                type: 'quiz',
                question: 'Which greeting is appropriate for 10 AM?',
                options: ['Good night', 'Good morning', 'Good evening', 'Hi'],
                correct: 1,
                explanation: 'Good morning is used from sunrise until around noon.'
            },
            {
                type: 'drag-drop',
                title: 'Match the greetings',
                pairs: [
                    { left: 'Casual', right: 'Hi' },
                    { left: 'Formal Morning', right: 'Good morning' },
                    { left: 'Formal Evening', right: 'Good evening' }
                ]
            },
            {
                type: 'practice',
                title: 'Practice Conversation',
                scenario: 'You meet someone at 3 PM. What do you say?',
                input: true
            }
        ]
    },
    
    // Standardized Lessons (Child)
    'standard-child-numbers': {
        type: 'standardized',
        age: 'child',
        title: 'Fun with Numbers (Ages 6-12)',
        sections: [
            {
                type: 'intro',
                content: '<h2>Let\'s Count Together! 🔢</h2><p>Learn numbers with fun pictures and games!</p>'
            },
            {
                type: 'visual',
                content: '<div class="number-display"><span class="big-number">1</span><p>One apple 🍎</p><span class="big-number">2</span><p>Two cats 🐱🐱</p><span class="big-number">3</span><p>Three stars ⭐⭐⭐</p></div>'
            },
            {
                type: 'game',
                title: 'Count the Objects',
                image: '🎈🎈🎈🎈',
                question: 'How many balloons do you see?',
                answer: 4
            },
            {
                type: 'practice',
                title: 'Draw your numbers!',
                content: 'Practice writing: 1, 2, 3, 4, 5'
            }
        ]
    },
    
    'standard-teen-grammar': {
        type: 'standardized',
        age: 'teen',
        title: 'Present Tense Basics (Ages 13-17)',
        sections: [
            {
                type: 'intro',
                content: '<h2>Present Tense Verbs</h2><p>Learn to use present tense correctly in sentences.</p>'
            },
            {
                type: 'content',
                content: '<h3>Simple Present Tense</h3><p>Use simple present for habits, facts, and routines.</p><p><strong>Formula:</strong> Subject + Verb (+ s/es for he/she/it)</p><p><strong>Examples:</strong></p><ul><li>I play soccer.</li><li>She plays piano.</li><li>They study English.</li></ul>'
            },
            {
                type: 'quiz',
                question: 'Choose the correct form: She ___ to school every day.',
                options: ['go', 'goes', 'going', 'went'],
                correct: 1,
                explanation: 'For third person singular (he/she/it), add -s or -es to the verb.'
            },
            {
                type: 'exercise',
                title: 'Fill in the blanks',
                exercises: [
                    { sentence: 'I ___(like) pizza.', answer: 'like' },
                    { sentence: 'He ___(watch) movies.', answer: 'watches' },
                    { sentence: 'We ___(study) English.', answer: 'study' }
                ]
            }
        ]
    },
    
    'standard-adult-business': {
        type: 'standardized',
        age: 'adult',
        title: 'Business English Essentials',
        sections: [
            {
                type: 'intro',
                content: '<h2>Business English</h2><p>Master professional English for the workplace.</p>'
            },
            {
                type: 'content',
                content: '<h3>Email Etiquette</h3><p>Professional emails should be clear, concise, and polite.</p><p><strong>Structure:</strong></p><ul><li>Subject line</li><li>Greeting</li><li>Body</li><li>Closing</li><li>Signature</li></ul>'
            },
            {
                type: 'example',
                title: 'Example Business Email',
                content: '<div class="email-example"><p><strong>Subject:</strong> Meeting Request</p><p><strong>Dear Mr. Smith,</strong></p><p>I hope this email finds you well. I would like to schedule a meeting to discuss the project proposal.</p><p>Best regards,<br>John Doe</p></div>'
            },
            {
                type: 'practice',
                title: 'Write a professional email',
                scenario: 'Write an email to request time off',
                input: true
            }
        ]
    },
    
    // AI Lessons based on diagnostic score
    'ai-beginner': {
        type: 'ai',
        level: 'beginner',
        title: 'Personalized Beginner Course',
        sections: [
            {
                type: 'intro',
                content: '<h2>Welcome to Your Personalized Course!</h2><p>Based on your diagnostic test, we\'ve created lessons just for you.</p>'
            },
            {
                type: 'adaptive-content',
                content: '<h3>Building Strong Foundations</h3><p>Since you\'re starting your English journey, we\'ll focus on essential basics:</p><ul><li>Common vocabulary (100 most used words)</li><li>Simple sentence structure</li><li>Basic pronunciation</li><li>Everyday conversations</li></ul>'
            },
            {
                type: 'quiz',
                question: 'Which word means "happy"?',
                options: ['sad', 'angry', 'glad', 'tired'],
                correct: 2,
                explanation: '"Glad" is a synonym for "happy".'
            },
            {
                type: 'ai-practice',
                title: 'AI-Guided Practice',
                content: 'Practice forming simple sentences with AI feedback.'
            }
        ]
    },
    
    'ai-intermediate': {
        type: 'ai',
        level: 'intermediate',
        title: 'Intermediate Skills Enhancement',
        sections: [
            {
                type: 'intro',
                content: '<h2>Advancing Your Skills</h2><p>Your diagnostic shows good fundamentals. Let\'s build on them!</p>'
            },
            {
                type: 'adaptive-content',
                content: '<h3>Intermediate Topics</h3><p>We\'ll focus on areas that will take you to the next level:</p><ul><li>Complex grammar structures</li><li>Idiomatic expressions</li><li>Advanced vocabulary</li><li>Writing skills</li></ul>'
            },
            {
                type: 'quiz',
                question: 'What does "break the ice" mean?',
                options: ['Fix something cold', 'Start a conversation', 'Break something', 'Ice skating'],
                correct: 1,
                explanation: '"Break the ice" is an idiom meaning to initiate conversation in a social setting.'
            }
        ]
    },
    
    'ai-advanced': {
        type: 'ai',
        level: 'advanced',
        title: 'Mastery and Refinement',
        sections: [
            {
                type: 'intro',
                content: '<h2>Reaching for Excellence</h2><p>You have strong English skills. Let\'s perfect them!</p>'
            },
            {
                type: 'adaptive-content',
                content: '<h3>Advanced Mastery</h3><p>Focus areas for advanced learners:</p><ul><li>Nuanced grammar and style</li><li>Academic writing</li><li>Sophisticated vocabulary</li><li>Cultural context and idioms</li></ul>'
            },
            {
                type: 'quiz',
                question: 'Which sentence demonstrates the subjunctive mood correctly?',
                options: ['If I was you, I would go.', 'If I were you, I would go.', 'If I am you, I would go.', 'If I be you, I would go.'],
                correct: 1,
                explanation: 'The subjunctive mood uses "were" instead of "was" for all subjects in hypothetical statements.'
            }
        ]
    }
};

let currentSection = 0;
let currentLessonId = null;
let lessonData = null;

document.addEventListener('DOMContentLoaded', function() {
    // Get lesson ID from URL
    const params = new URLSearchParams(window.location.search);
    currentLessonId = params.get('id');
    
    if (!currentLessonId || !lessonContent[currentLessonId]) {
        document.getElementById('lesson-content').innerHTML = '<p>Lesson not found. <a href="lessons.html">Back to Lessons</a></p>';
        return;
    }
    
    lessonData = lessonContent[currentLessonId];
    loadSection(0);
    
    // Navigation buttons
    document.getElementById('next-section').addEventListener('click', nextSection);
    document.getElementById('prev-section').addEventListener('click', prevSection);
    document.getElementById('complete-lesson').addEventListener('click', completeLesson);
});

function loadSection(index) {
    currentSection = index;
    const section = lessonData.sections[index];
    const contentDiv = document.getElementById('lesson-content');
    
    // Update progress
    const progress = ((index + 1) / lessonData.sections.length) * 100;
    document.getElementById('lesson-progress').style.width = `${progress}%`;
    
    // Show/hide navigation
    document.getElementById('prev-section').style.display = index > 0 ? 'inline-block' : 'none';
    document.getElementById('next-section').style.display = index < lessonData.sections.length - 1 ? 'inline-block' : 'none';
    document.getElementById('complete-lesson').style.display = index === lessonData.sections.length - 1 ? 'inline-block' : 'none';
    
    // Load section content
    let html = '';
    
    switch(section.type) {
        case 'intro':
        case 'content':
            html = section.content;
            break;
            
        case 'quiz':
            html = renderQuiz(section);
            break;
            
        case 'exercise':
            html = renderExercise(section);
            break;
            
        case 'practice':
            html = renderPractice(section);
            break;
            
        case 'visual':
            html = section.content;
            break;
            
        case 'game':
            html = renderGame(section);
            break;
            
        case 'adaptive-content':
            html = section.content;
            break;
            
        default:
            html = '<p>Content type not recognized.</p>';
    }
    
    contentDiv.innerHTML = html;
}

function renderQuiz(section) {
    const options = section.options.map((opt, idx) => 
        `<button class="quiz-option" data-index="${idx}">${opt}</button>`
    ).join('');
    
    return `
        <div class="lesson-section quiz-section">
            <h3>${section.question || 'Quiz'}</h3>
            <div class="quiz-options">${options}</div>
            <div id="quiz-feedback" style="display: none;"></div>
        </div>
        <script>
            document.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', function() {
                    const selected = parseInt(this.getAttribute('data-index'));
                    const correct = ${section.correct};
                    const feedback = document.getElementById('quiz-feedback');
                    
                    document.querySelectorAll('.quiz-option').forEach(b => {
                        b.disabled = true;
                        if (parseInt(b.getAttribute('data-index')) === correct) {
                            b.style.background = '#d1fae5';
                        }
                        if (parseInt(b.getAttribute('data-index')) === selected && selected !== correct) {
                            b.style.background = '#fee2e2';
                        }
                    });
                    
                    if (selected === correct) {
                        feedback.innerHTML = '<p class="correct">✓ Correct! ' + ${JSON.stringify(section.explanation || 'Well done!')} + '</p>';
                    } else {
                        feedback.innerHTML = '<p class="incorrect">✗ Incorrect. ' + ${JSON.stringify(section.explanation || 'Try again!')} + '</p>';
                    }
                    feedback.style.display = 'block';
                });
            });
        </script>
    `;
}

function renderExercise(section) {
    const exercises = section.exercises.map((ex, idx) => 
        `<div class="exercise-item">
            <p>${ex.sentence}</p>
            <input type="text" class="exercise-input" data-answer="${ex.answer.toLowerCase()}">
            <span class="exercise-check"></span>
        </div>`
    ).join('');
    
    return `
        <div class="lesson-section exercise-section">
            <h3>${section.title || 'Exercise'}</h3>
            ${exercises}
            <button class="btn btn-primary" onclick="checkExercises()">Check Answers</button>
        </div>
        <script>
            function checkExercises() {
                document.querySelectorAll('.exercise-item').forEach(item => {
                    const input = item.querySelector('.exercise-input');
                    const check = item.querySelector('.exercise-check');
                    const answer = input.getAttribute('data-answer');
                    
                    if (input.value.toLowerCase().trim() === answer) {
                        check.innerHTML = '✓';
                        check.style.color = '#10b981';
                        input.style.borderColor = '#10b981';
                    } else {
                        check.innerHTML = '✗';
                        check.style.color = '#ef4444';
                        input.style.borderColor = '#ef4444';
                    }
                });
            }
        </script>
    `;
}

function renderPractice(section) {
    return `
        <div class="lesson-section practice-section">
            <h3>${section.title || 'Practice'}</h3>
            <p>${section.scenario || section.content}</p>
            ${section.input ? '<textarea class="practice-input" placeholder="Type your response here..."></textarea>' : ''}
        </div>
    `;
}

function renderGame(section) {
    return `
        <div class="lesson-section game-section">
            <h3>${section.title || 'Game'}</h3>
            <div class="game-display">${section.image || section.content}</div>
            <p>${section.question}</p>
            <input type="number" class="game-input" placeholder="Your answer">
            <button class="btn btn-primary" onclick="checkGameAnswer(${section.answer})">Check</button>
            <div id="game-feedback"></div>
        </div>
        <script>
            function checkGameAnswer(correct) {
                const input = document.querySelector('.game-input');
                const feedback = document.getElementById('game-feedback');
                if (parseInt(input.value) === correct) {
                    feedback.innerHTML = '<p class="correct">✓ Correct! Great job!</p>';
                } else {
                    feedback.innerHTML = '<p class="incorrect">✗ Try again!</p>';
                }
            }
        </script>
    `;
}

function nextSection() {
    if (currentSection < lessonData.sections.length - 1) {
        loadSection(currentSection + 1);
    }
}

function prevSection() {
    if (currentSection > 0) {
        loadSection(currentSection - 1);
    }
}

function completeLesson() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        if (!users[userIndex].lessonsCompleted) {
            users[userIndex].lessonsCompleted = [];
        }
        
        if (!users[userIndex].lessonsCompleted.includes(currentLessonId)) {
            users[userIndex].lessonsCompleted.push(currentLessonId);
            const updatedUser = users[userIndex];
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            
            alert('Lesson completed! Great job! 🎉');
            window.location.href = 'lessons.html';
        } else {
            alert('You have already completed this lesson!');
            window.location.href = 'lessons.html';
        }
    }
}
