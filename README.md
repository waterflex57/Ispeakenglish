# English Tutor App

A comprehensive HTML-based English learning application with adaptive diagnostic testing, personalized lessons, and progress tracking.

## Features

### 🔐 Authentication System
- User registration and login
- Secure session management using localStorage
- User profile management

### 🎯 Adaptive Diagnostic Test
- 20-question adaptive assessment
- Questions get harder when answered correctly
- Questions get easier when answered incorrectly
- Automatically determines your English proficiency level

### 📚 Lessons Menu
- Lessons organized by difficulty level:
  - **Beginner**: Basic greetings, numbers, present tense, vocabulary
  - **Intermediate**: Past/future tense, conditionals, phrasal verbs
  - **Advanced**: Complex grammar, idioms, formal writing, advanced vocabulary
- Filter lessons by difficulty level
- Track completed lessons

### 📖 Word of the Day
- Daily featured English word with:
  - Pronunciation guide
  - Definition
  - Example sentence
- Words change daily based on the date

### 👤 User Profile
- View your statistics:
  - Current English level
  - Diagnostic test score
  - Completed lessons count
  - Learning streak
- Achievement badges system

## Getting Started

### Installation
No installation required! This is a pure HTML/CSS/JavaScript application that runs directly in your web browser.

### Usage
1. Open `index.html` in your web browser
2. Create an account or login with existing credentials
3. Take the diagnostic test to assess your level
4. Browse and complete lessons based on your level
5. Check your profile to track progress

### File Structure
```
english-tutor/
├── index.html          # Login/Registration page
├── dashboard.html      # Main dashboard with word of the day
├── profile.html        # User profile and statistics
├── diagnostic.html     # Adaptive diagnostic test
├── lessons.html        # Available lessons menu
├── styles.css          # Main stylesheet
├── app.js              # Core application logic
├── diagnostic.js       # Diagnostic test functionality
└── lessons.js          # Lessons management
```

## Technical Details

### Data Storage
All user data is stored locally in the browser using `localStorage`:
- User accounts and authentication
- Progress tracking
- Completed lessons
- Diagnostic results

### Adaptive Diagnostic Algorithm
The diagnostic test uses an adaptive algorithm:
- **Starting Level**: Level 1 (Beginner)
- **Correct Answer**: Increases difficulty level
- **Incorrect Answer**: Decreases difficulty level
- **Final Assessment**: Based on average difficulty of questions answered

### Levels Determined
- **Beginner** (< 1.5): Just starting
- **Elementary** (1.5-2.5): Basic understanding
- **Intermediate** (2.5-3.5): Good fundamentals
- **Upper Intermediate** (3.5-4.5): Strong skills
- **Advanced** (≥ 4.5): Excellent proficiency

## Browser Compatibility
Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Future Enhancements
Potential features for expansion:
- Actual lesson content pages
- Interactive exercises
- Pronunciation practice
- Writing exercises
- Community features

## License
Free to use and modify for educational purposes.
