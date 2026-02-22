// Diagnostic Test JavaScript

const diagnosticQuestions = {
    1: [
        { question: "What is the past tense of 'go'?", options: ["goed", "went", "gone", "going"], correct: 1 },
        { question: "Choose the correct sentence:", options: ["I am go to school", "I go to school", "I goes to school", "I going to school"], correct: 1 },
        { question: "What does 'hello' mean?", options: ["Goodbye", "Thank you", "Greeting", "Sorry"], correct: 2 },
        { question: "Which word is a noun?", options: ["run", "beautiful", "cat", "quickly"], correct: 2 },
        { question: "Complete: I ___ a student.", options: ["am", "is", "are", "be"], correct: 0 }
    ],
    2: [
        { question: "Choose the correct form: She ___ to the store yesterday.", options: ["go", "went", "gone", "going"], correct: 1 },
        { question: "What is the plural of 'child'?", options: ["childs", "children", "childes", "childrens"], correct: 1 },
        { question: "Which sentence is correct?", options: ["He don't like pizza", "He doesn't like pizza", "He not like pizza", "He no like pizza"], correct: 1 },
        { question: "What does 'acquire' mean?", options: ["to lose", "to obtain", "to forget", "to break"], correct: 1 },
        { question: "Complete: I have ___ this movie before.", options: ["see", "saw", "seen", "seeing"], correct: 2 }
    ],
    3: [
        { question: "Choose the correct conditional: If I ___ rich, I would travel.", options: ["am", "was", "were", "be"], correct: 2 },
        { question: "What is the meaning of 'ambiguous'?", options: ["clear", "uncertain", "happy", "sad"], correct: 1 },
        { question: "Which sentence uses passive voice correctly?", options: ["The cake was baked by Mary", "The cake baked by Mary", "Mary was baked the cake", "The cake baked"], correct: 0 },
        { question: "What is the past participle of 'write'?", options: ["write", "wrote", "written", "writed"], correct: 2 },
        { question: "Choose the correct phrasal verb: I need to ___ this problem.", options: ["figure out", "figure in", "figure up", "figure to"], correct: 0 }
    ],
    4: [
        { question: "What does 'serendipity' mean?", options: ["sadness", "unexpected discovery", "anger", "confusion"], correct: 1 },
        { question: "Choose the correct subjunctive: I suggest that he ___ early.", options: ["arrive", "arrives", "arrived", "arriving"], correct: 0 },
        { question: "What is the correct use of 'whom'?", options: ["Who did you see?", "Whom did you see?", "Who did see you?", "Whom did see you?"], correct: 1 },
        { question: "What does 'ubiquitous' mean?", options: ["rare", "everywhere", "expensive", "difficult"], correct: 1 },
        { question: "Complete the idiom: It's raining ___ and dogs.", options: ["cats", "cows", "horses", "fish"], correct: 0 }
    ],
    5: [
        { question: "What is the meaning of 'pernicious'?", options: ["helpful", "harmful", "beautiful", "strange"], correct: 1 },
        { question: "Choose the correct gerund usage:", options: ["I enjoy to read", "I enjoy reading", "I enjoy read", "I enjoy reads"], correct: 1 },
        { question: "What does 'ephemeral' mean?", options: ["permanent", "temporary", "large", "small"], correct: 1 },
        { question: "Which sentence demonstrates correct parallel structure?", options: ["She likes cooking, reading, and to swim", "She likes cooking, reading, and swimming", "She likes to cook, reading, and swimming", "She likes cooking, to read, and swimming"], correct: 1 },
        { question: "What is the meaning of 'quintessential'?", options: ["average", "perfect example", "confusing", "difficult"], correct: 1 }
    ]
};

let currentLevel = 1;
let questionsAnswered = 0;
let totalDifficulty = 0;
let selectedOption = null;

document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-diagnostic');
    const startScreen = document.getElementById('start-screen');
    const testScreen = document.getElementById('test-screen');
    const resultsScreen = document.getElementById('results-screen');
    const submitBtn = document.getElementById('submit-answer');
    
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            startScreen.style.display = 'none';
            testScreen.style.display = 'block';
            loadQuestion();
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            if (selectedOption === null) return;
            
            const options = document.querySelectorAll('.option');
            const correctIndex = diagnosticQuestions[currentLevel][getQuestionIndex()].correct;
            
            // Disable all options
            options.forEach(opt => opt.style.pointerEvents = 'none');
            
            // Show correct answer
            options[correctIndex].style.background = '#d1fae5';
            options[correctIndex].style.borderColor = '#10b981';
            
            // Show wrong answer if selected
            if (selectedOption !== correctIndex) {
                options[selectedOption].style.background = '#fee2e2';
                options[selectedOption].style.borderColor = '#ef4444';
            }
            
            // Adjust difficulty for next question
            if (selectedOption === correctIndex) {
                // Correct answer - increase difficulty
                if (currentLevel < 5) {
                    currentLevel = Math.min(5, currentLevel + 1);
                }
            } else {
                // Wrong answer - decrease difficulty
                currentLevel = Math.max(1, currentLevel - 1);
            }
            
            totalDifficulty += currentLevel;
            questionsAnswered++;
            
            setTimeout(() => {
                if (questionsAnswered >= 20) {
                    showResults();
                } else {
                    loadQuestion();
                    selectedOption = null;
                }
            }, 2000);
        });
    }
});

function getQuestionIndex() {
    // Cycle through questions at current level
    return questionsAnswered % diagnosticQuestions[currentLevel].length;
}

function loadQuestion() {
    const questionIndex = getQuestionIndex();
    const questionData = diagnosticQuestions[currentLevel][questionIndex];
    
    document.getElementById('question-text').textContent = questionData.question;
    document.getElementById('question-number').textContent = questionsAnswered + 1;
    document.getElementById('difficulty-display').textContent = `Level: ${currentLevel}`;
    
    // Update progress bar
    const progress = ((questionsAnswered + 1) / 20) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    
    // Load options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', function() {
            // Remove previous selection
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Select this option
            optionDiv.classList.add('selected');
            selectedOption = index;
            document.getElementById('submit-answer').disabled = false;
        });
        optionsContainer.appendChild(optionDiv);
    });
    
    // Reset submit button
    document.getElementById('submit-answer').disabled = true;
    selectedOption = null;
}

function showResults() {
    document.getElementById('test-screen').style.display = 'none';
    document.getElementById('results-screen').style.display = 'block';
    
    const avgDifficulty = (totalDifficulty / 20).toFixed(1);
    let level, description;
    
    if (avgDifficulty < 1.5) {
        level = 'Beginner';
        description = 'You are just starting your English learning journey. Great work on taking the diagnostic!';
    } else if (avgDifficulty < 2.5) {
        level = 'Elementary';
        description = 'You have a basic understanding of English. Keep practicing to improve!';
    } else if (avgDifficulty < 3.5) {
        level = 'Intermediate';
        description = 'You have a good grasp of English fundamentals. You\'re ready for more challenging content!';
    } else if (avgDifficulty < 4.5) {
        level = 'Upper Intermediate';
        description = 'You have strong English skills. Advanced lessons will help you perfect your skills!';
    } else {
        level = 'Advanced';
        description = 'Excellent! You have advanced English proficiency. Keep refining your skills!';
    }
    
    document.getElementById('final-level').textContent = level;
    document.getElementById('level-description').textContent = description;
    document.getElementById('questions-answered').textContent = questionsAnswered;
    document.getElementById('avg-difficulty').textContent = avgDifficulty;
    document.getElementById('estimated-level').textContent = level;
    
    // Save results to user profile
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        
        if (userIndex !== -1) {
            users[userIndex].level = level;
            users[userIndex].diagnosticScore = avgDifficulty;
            users[userIndex].diagnosticTaken = true;
            
            const updatedUser = users[userIndex];
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        }
    }
}
