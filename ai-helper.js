// AI Helper - Client-side chatbot (no API key required)

// Knowledge base for English learning questions
const aiKnowledgeBase = {
    greetings: {
        patterns: ['hello', 'hi', 'greeting', 'greet', 'how to say hello'],
        responses: [
            "Common greetings in English include: 'Hello', 'Hi', 'Good morning', 'Good afternoon', 'Good evening'. Use 'Hello' or 'Hi' for casual situations, and time-specific greetings for more formal settings."
        ]
    },
    grammar: {
        patterns: ['grammar', 'tense', 'verb', 'noun', 'adjective', 'sentence structure', 'subject', 'object'],
        responses: [
            "English grammar includes: nouns (people, places, things), verbs (actions), adjectives (describe nouns), and sentence structure (Subject-Verb-Object). Would you like help with a specific grammar topic?",
            "Basic sentence structure in English follows Subject-Verb-Object order. For example: 'I (subject) eat (verb) apples (object).' What grammar topic would you like to learn about?"
        ]
    },
    vocabulary: {
        patterns: ['vocabulary', 'word', 'meaning', 'definition', 'what does', 'synonym', 'antonym'],
        responses: [
            "Building vocabulary is essential for learning English! Try reading, using flashcards, and practicing new words in sentences. Which word would you like to learn about?",
            "To improve vocabulary: read daily, keep a word journal, use new words in conversations, and review regularly. What specific word or topic interests you?"
        ]
    },
    pronunciation: {
        patterns: ['pronunciation', 'pronounce', 'how to say', 'sound', 'accent', 'phonetic'],
        responses: [
            "Pronunciation can be challenging! Key tips: listen to native speakers, practice phonetics, record yourself, and use pronunciation guides. What word would you like help pronouncing?",
            "English pronunciation varies by region. Focus on: vowel sounds, consonant clusters, word stress, and intonation. Which word or sound is troubling you?"
        ]
    },
    pastTense: {
        patterns: ['past tense', 'past form', 'yesterday', 'irregular verbs', 'ed ending'],
        responses: [
            "Past tense indicates actions that happened before now. Regular verbs add '-ed' (walk → walked). Irregular verbs change form (go → went, see → saw). Which verb do you need help with?",
            "For past tense: regular verbs add '-ed', but irregular verbs have unique forms. Common irregulars: go→went, have→had, see→saw, take→took. Need help with a specific verb?"
        ]
    },
    futureTense: {
        patterns: ['future', 'will', 'going to', 'tomorrow', 'shall'],
        responses: [
            "Future tense expresses actions that will happen. Use 'will' + base verb (I will go), or 'be going to' + base verb (I am going to study). Which one would you like to practice?",
            "Ways to express future: 'will' for decisions/spontaneous actions, 'going to' for plans/intentions, and present continuous for scheduled events. What would you like to say in the future?"
        ]
    },
    articles: {
        patterns: ['a', 'an', 'the', 'article', 'when to use'],
        responses: [
            "Articles: 'a/an' for non-specific nouns (a book, an apple). 'the' for specific nouns (the book I mentioned). Use 'a' before consonant sounds, 'an' before vowel sounds.",
            "'A' and 'an' are indefinite articles for general nouns. 'The' is definite and refers to specific things. Need examples for a particular situation?"
        ]
    },
    prepositions: {
        patterns: ['preposition', 'in', 'on', 'at', 'by', 'with', 'to', 'for'],
        responses: [
            "Prepositions show relationships. 'In' for enclosed spaces (in the room), 'on' for surfaces (on the table), 'at' for points (at school). Which preposition confuses you?",
            "Common prepositions: in/on/at for location, by/with/for for means/purpose, to/from for direction. Context determines usage. What specific preposition do you need help with?"
        ]
    },
    idioms: {
        patterns: ['idiom', 'expression', 'phrase', 'figure of speech'],
        responses: [
            "Idioms are phrases with meanings different from literal words. Examples: 'Break the ice' (start conversation), 'Piece of cake' (easy), 'Under the weather' (sick). Want to learn more?",
            "Idioms make English colorful! They're cultural expressions. 'It's raining cats and dogs' means heavy rain, not actual animals! Which idiom interests you?"
        ]
    },
    writing: {
        patterns: ['write', 'writing', 'essay', 'paragraph', 'formal', 'informal', 'letter'],
        responses: [
            "Good writing needs: clear structure (introduction, body, conclusion), proper grammar, varied vocabulary, and appropriate tone (formal/informal). What type of writing are you working on?",
            "Writing tips: plan your ideas first, use topic sentences, support with examples, check grammar and spelling. For formal writing, avoid contractions. What writing task are you tackling?"
        ]
    },
    general: {
        patterns: ['help', 'how', 'explain', 'teach', 'learn', 'study', 'practice'],
        responses: [
            "I'm here to help you learn English! I can help with grammar, vocabulary, pronunciation, writing, and more. What would you like to learn today?",
            "Great that you're practicing! Whether it's grammar, vocabulary, or conversation skills, I'm here to help. What specific topic would you like to work on?",
            "Learning English takes practice! Focus on: reading daily, speaking regularly, listening to English content, and writing exercises. What area would you like to improve?"
        ]
    }
};

// Simple pattern matching AI
function getAIResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check for greetings first
    if (message.match(/\b(hello|hi|hey|good morning|good afternoon|good evening)\b/)) {
        return "Hello! I'm your AI English tutor. I can help you with grammar, vocabulary, pronunciation, writing, and more. What would you like to learn today?";
    }
    
    // Check for thanks
    if (message.match(/\b(thanks|thank you|thx|appreciate)\b/)) {
        return "You're welcome! Keep practicing and don't hesitate to ask if you need more help. Good luck with your English learning!";
    }
    
    // Check each knowledge base category
    for (const [category, data] of Object.entries(aiKnowledgeBase)) {
        for (const pattern of data.patterns) {
            if (message.includes(pattern)) {
                const responses = data.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    
    // Default responses based on keywords
    if (message.includes('what') || message.includes('how') || message.includes('why')) {
        return "That's a great question! To give you the best answer, could you provide a bit more detail? For example, if you're asking about grammar, which specific topic (tenses, articles, prepositions, etc.) interests you?";
    }
    
    if (message.includes('example') || message.includes('example sentence')) {
        return "Examples help a lot! Could you specify what grammar point or vocabulary word you'd like examples for? I'll provide clear, useful sentences.";
    }
    
    // Default response
    return "I'd love to help! I can assist with English grammar, vocabulary, pronunciation, writing, idioms, and more. Could you be more specific about what you'd like to learn? For example: 'How do I use past tense?' or 'What does this word mean?'";
}

// Initialize AI Helper
document.addEventListener('DOMContentLoaded', function() {
    const aiHelperBtn = document.getElementById('ai-helper-btn');
    const aiHelperChat = document.getElementById('ai-helper-chat');
    const closeAiHelper = document.getElementById('close-ai-helper');
    const chatInput = document.getElementById('ai-chat-input');
    const chatSend = document.getElementById('ai-chat-send');
    const chatMessages = document.getElementById('ai-chat-messages');
    
    if (aiHelperBtn && aiHelperChat) {
        aiHelperBtn.addEventListener('click', function(e) {
            e.preventDefault();
            aiHelperChat.style.display = 'block';
            addAIMessage("Hello! I'm your AI English tutor. I can help you with grammar, vocabulary, pronunciation, writing, idioms, and more. What would you like to learn today?", 'ai');
            chatInput.focus();
        });
    }
    
    if (closeAiHelper) {
        closeAiHelper.addEventListener('click', function() {
            aiHelperChat.style.display = 'none';
            chatMessages.innerHTML = '';
        });
    }
    
    function addAIMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}-message`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addAIMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate thinking
        setTimeout(() => {
            const response = getAIResponse(message);
            addAIMessage(response, 'ai');
        }, 500);
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
