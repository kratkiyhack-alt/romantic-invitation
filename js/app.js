class App {
    constructor() {
        this.state = {
            currentScreen: 1,
            selectedFood: null,
            selectedDate: null,
            selectedTime: null,
            noButtonClicks: 0,
            isAnimating: false
        };

        this.screens = {
            1: document.getElementById('screen1'),
            2: document.getElementById('screen2'),
            3: document.getElementById('screen3'),
            4: document.getElementById('screen4'),
            5: document.getElementById('screen5')
        };

        this.init();
    }

    init() {
        this.createFloatingHearts();
        this.bindEvents();
    }

    createFloatingHearts() {
        const container = document.getElementById('floatingHearts');
        const hearts = ['❤️', '💕', '💗', '💖', '💝'];
        
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('span');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDelay = `${Math.random() * 8}s`;
            heart.style.animationDuration = `${6 + Math.random() * 4}s`;
            container.appendChild(heart);
        }
    }

    bindEvents() {
        if (typeof UI !== 'undefined') {
            UI.init();
        }
        if (typeof Pages !== 'undefined') {
            Pages.init();
        }
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
    }

    getState() {
        return this.state;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
