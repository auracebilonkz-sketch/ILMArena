// ILMArena - Islamic Knowledge Game
// Telegram WebApp Script

// Game state
let gameState = {
    totalRewards: 1250,
    todayTaps: 25,
    dailyGoal: 100,
    streak: 3,
    cards: [
        { name: "Allah", arabic: "الله", level: 1, income: 10 },
        { name: "Ar-Rahman", arabic: "الرحمن", level: 1, income: 12 },
        { name: "Ar-Rahim", arabic: "الرحيم", level: 1, income: 15 },
        { name: "Al-Malik", arabic: "الملك", level: 1, income: 18 },
        { name: "Al-Quddus", arabic: "القدوس", level: 1, income: 20 }
    ],
    language: 'en',
    userName: 'User'
};

// Language translations
const translations = {
    en: {
        welcome: "Welcome to ILMArena!",
        startGame: "🎮 Start Game",
        stats: "📊 Statistics",
        myCards: "🃏 My Cards",
        dailyTask: "📅 Daily Task",
        inviteFriends: "👥 Invite Friends",
        totalRewards: "Total Rewards",
        today: "Today",
        tapToEarn: "Tap to earn rewards",
        gameTitle: "Islamic Knowledge Game",
        dailyProgress: "Daily Progress",
        completeTask: "Complete Daily Task",
        earnRewards: "Earn Rewards",
        yourCards: "Your Cards",
        cardName: "Name",
        cardLevel: "Level",
        cardIncome: "Income/hour",
        buyCard: "Buy Card",
        upgrade: "Upgrade",
        back: "Back",
        save: "Save",
        loading: "Loading...",
        error: "Error",
        success: "Success!"
    },
    ru: {
        welcome: "Добро пожаловать в ILMArena!",
        startGame: "🎮 Начать игру",
        stats: "📊 Статистика",
        myCards: "🃏 Мои карточки",
        dailyTask: "📅 Ежедневное задание",
        inviteFriends: "👥 Пригласить друзей",
        totalRewards: "Всего наград",
        today: "Сегодня",
        tapToEarn: "Нажмите, чтобы заработать",
        gameTitle: "Исламская игра знаний",
        dailyProgress: "Ежедневный прогресс",
        completeTask: "Выполнить задание",
        earnRewards: "Заработать награды",
        yourCards: "Ваши карточки",
        cardName: "Название",
        cardLevel: "Уровень",
        cardIncome: "Доход/час",
        buyCard: "Купить карточку",
        upgrade: "Улучшить",
        back: "Назад",
        save: "Сохранить",
        loading: "Загрузка...",
        error: "Ошибка",
        success: "Успешно!"
    }
};

// Initialize Telegram WebApp
let tg = null;
let user = null;

// DOM Elements
let elements = {};

// Initialize the game
function initGame() {
    // Get Telegram WebApp
    if (typeof Telegram !== 'undefined') {
        tg = window.Telegram.WebApp;
        tg.expand(); // Expand to full screen
        tg.ready();
        
        // Get user data
        user = tg.initDataUnsafe.user;
        if (user) {
            gameState.userName = user.first_name || 'User';
            gameState.language = (user.language_code === 'ru') ? 'ru' : 'en';
        }
        
        // Setup MainButton
        tg.MainButton.setText(getTranslation('startGame'));
        tg.MainButton.show();
        tg.MainButton.onClick(startGame);
        
        // Send data to bot
        tg.sendData(JSON.stringify({
            action: "webapp_opened",
            userId: user ? user.id : 0,
            timestamp: new Date().toISOString()
        }));
    }
    
    // Cache DOM elements
    cacheElements();
    
    // Update UI
    updateUI();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log("ILMArena game initialized!");
}

// Cache DOM elements
function cacheElements() {
    elements = {
        userName: document.getElementById('userName'),
        subtitle: document.getElementById('subtitle'),
        langBtn: document.querySelector('.lang-btn'),
        totalRewards: document.querySelector('.stats div:nth-child(2)'),
        todayProgress: document.querySelector('.stats div:last-child span'),
        allButtons: document.querySelectorAll('.btn')
    };
}

// Update UI with current language
function updateUI() {
    const t = translations[gameState.language];
    
    // Update text elements
    if (elements.subtitle) elements.subtitle.textContent = t.gameTitle;
    if (elements.userName) elements.userName.textContent = `${t.welcome}, ${gameState.userName}!`;
    
    // Update buttons
    if (elements.allButtons.length >= 5) {
        elements.allButtons[0].innerHTML = t.startGame;
        elements.allButtons[1].innerHTML = t.stats;
        elements.allButtons[2].innerHTML = t.myCards;
        elements.allButtons[3].innerHTML = t.dailyTask;
        elements.allButtons[4].innerHTML = t.inviteFriends;
    }
    
    // Update stats
    if (elements.totalRewards) {
        elements.totalRewards.textContent = gameState.totalRewards.toLocaleString();
    }
    
    if (elements.todayProgress) {
        elements.todayProgress.textContent = `${gameState.todayTaps}/${gameState.dailyGoal}`;
    }
    
    // Update language button
    if (elements.langBtn) {
        elements.langBtn.textContent = gameState.language === 'en' ? 'EN/РУ' : 'РУ/EN';
    }
    
    // Update Telegram MainButton
    if (tg) {
        tg.MainButton.setText(t.startGame);
    }
}

// Get translation
function getTranslation(key) {
    return translations[gameState.language][key] || key;
}

// Setup event listeners
function setupEventListeners() {
    // Language toggle
    if (elements.langBtn) {
        elements.langBtn.onclick = toggleLanguage;
    }
    
    // Game buttons
    const buttons = document.querySelectorAll('.btn');
    if (buttons.length >= 5) {
        buttons[0].onclick = startGame;           // Start Game
        buttons[1].onclick = showStats;           // Statistics
        buttons[2].onclick = showCards;           // My Cards
        buttons[3].onclick = showDailyTask;       // Daily Task
        buttons[4].onclick = showInviteFriends;   // Invite Friends
    }
}

// Toggle language
function toggleLanguage() {
    gameState.language = gameState.language === 'en' ? 'ru' : 'en';
    updateUI();
    saveGameState();
    
    if (tg) {
        tg.HapticFeedback.impactOccurred('light');
    }
}

// Start game
function startGame() {
    if (tg) {
        tg.showAlert(getTranslation('loading') + '...');
        
        // Simulate game start
        setTimeout(() => {
            // Earn reward on tap
            gameState.totalRewards += 10;
            gameState.todayTaps += 1;
            
            // Check daily goal
            if (gameState.todayTaps >= gameState.dailyGoal) {
                gameState.totalRewards += 1000;
                gameState.streak += 1;
                gameState.todayTaps = 0;
                
                tg.showAlert(`🎉 ${getTranslation('success')}! +1000 ${getTranslation('totalRewards').toLowerCase()}!`);
            }
            
            updateUI();
            saveGameState();
            
            tg.HapticFeedback.impactOccurred('medium');
        }, 500);
    } else {
        alert(getTranslation('tapToEarn') + '! +10');
        gameState.totalRewards += 10;
        gameState.todayTaps += 1;
        updateUI();
        saveGameState();
    }
}

// Show statistics
function showStats() {
    const statsText = `
📊 ${getTranslation('stats')}:

🏆 ${getTranslation('totalRewards')}: ${gameState.totalRewards.toLocaleString()}
📅 ${getTranslation('today')}: ${gameState.todayTaps}/${gameState.dailyGoal}
🃏 ${getTranslation('yourCards')}: ${gameState.cards.length}
🔥 ${gameState.language === 'en' ? 'Streak' : 'Серия'}: ${gameState.streak} ${gameState.language === 'en' ? 'days' : 'дня'}
`;
    
    if (tg) {
        tg.showAlert(statsText);
        tg.HapticFeedback.impactOccurred('light');
    } else {
        alert(statsText);
    }
}

// Show cards
function showCards() {
    let cardsText = `🃏 ${getTranslation('yourCards')}:\n\n`;
    
    gameState.cards.forEach((card, index) => {
        cardsText += `${index + 1}. ${card.name} (${card.arabic})\n`;
        cardsText += `   ${getTranslation('cardLevel')}: ${card.level}\n`;
        cardsText += `   ${getTranslation('cardIncome')}: ${card.income}\n\n`;
    });
    
    cardsText += `${getTranslation('totalRewards')}: ${gameState.totalRewards.toLocaleString()}`;
    
    if (tg) {
        tg.showAlert(cardsText);
        tg.HapticFeedback.impactOccurred('light');
    } else {
        alert(cardsText);
    }
}

// Show daily task
function showDailyTask() {
    const progress = Math.min((gameState.todayTaps / gameState.dailyGoal) * 100, 100);
    const progressBar = '█'.repeat(Math.floor(progress / 10)) + '░'.repeat(10 - Math.floor(progress / 10));
    
    const dailyText = `
📅 ${getTranslation('dailyTask')}:

${getTranslation('tapToEarn')} ${gameState.dailyGoal} ${gameState.language === 'en' ? 'times' : 'раз'}

${getTranslation('dailyProgress')}:
${progressBar} ${Math.round(progress)}%

🎯 ${gameState.todayTaps}/${gameState.dailyGoal}
💰 +1000 ${getTranslation('totalRewards').toLowerCase()}
`;
    
    if (tg) {
        tg.showAlert(dailyText);
        tg.HapticFeedback.impactOccurred('light');
    } else {
        alert(dailyText);
    }
}

// Show invite friends
function showInviteFriends() {
    const userId = user ? user.id : 'GUEST';
    const referralCode = `ILMA_${userId}`;
    
    const inviteText = `
👥 ${getTranslation('inviteFriends')}:

${getTranslation('yourCards')}: ${referralCode}

${gameState.language === 'en' ? 'Per referral:' : 'За приглашение:'}
• ${gameState.language === 'en' ? 'You get:' : 'Вы получаете:'} 5,000 ${getTranslation('totalRewards').toLowerCase()}
• ${gameState.language === 'en' ? 'Friend gets:' : 'Друг получает:'} 1,000 ${getTranslation('totalRewards').toLowerCase()}

${gameState.language === 'en' ? 'Share and earn more!' : 'Делитесь и зарабатывайте больше!'}
`;
    
    if (tg) {
        tg.showAlert(inviteText);
        tg.HapticFeedback.impactOccurred('light');
        
        // Copy to clipboard on Telegram
        if (navigator.clipboard) {
            navigator.clipboard.writeText(`https://t.me/ILMArenabot?start=${userId}`);
        }
    } else {
        alert(inviteText);
    }
}

// Save game state to localStorage
function saveGameState() {
    try {
        localStorage.setItem('ilmaArenaGameState', JSON.stringify(gameState));
    } catch (e) {
        console.error('Error saving game state:', e);
    }
}

// Load game state from localStorage
function loadGameState() {
    try {
        const saved = localStorage.getItem('ilmaArenaGameState');
        if (saved) {
            const parsed = JSON.parse(saved);
            gameState = { ...gameState, ...parsed };
        }
    } catch (e) {
        console.error('Error loading game state:', e);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    initGame();
    
    // Auto-save every minute
    setInterval(saveGameState, 60000);
    
    // Show welcome message
    setTimeout(() => {
        if (tg && user) {
            tg.showAlert(`${getTranslation('welcome')}, ${user.first_name}! ${getTranslation('tapToEarn')}!`);
        }
    }, 1000);
});

// Export for debugging
window.ILMArena = {
    gameState,
    translations,
    initGame,
    startGame,
    showStats,
    showCards,
    toggleLanguage,
    saveGameState,
    loadGameState
};

console.log("ILMArena script loaded successfully!");