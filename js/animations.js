class Animations {
    static createKiss(x, y) {
        const kiss = document.createElement('div');
        kiss.className = 'kiss';
        kiss.textContent = '💋';
        kiss.style.left = `${x}px`;
        kiss.style.top = `${y}px`;
        kiss.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
        kiss.style.setProperty('--ty', `${-100 - Math.random() * 100}px`);
        kiss.classList.add('kiss-animation');
        document.body.appendChild(kiss);

        setTimeout(() => kiss.remove(), 800);
    }

    static createHeart(x, y) {
        const heart = document.createElement('div');
        heart.className = 'small-heart';
        heart.textContent = '❤️';
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 150}px`);
        heart.style.setProperty('--ty', `${-50 - Math.random() * 100}px`);
        heart.style.setProperty('--rot', `${Math.random() * 360}deg`);
        heart.classList.add('heart-animation');
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }

    static createMultipleHearts(x, y, count = 5) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                this.createHeart(
                    x + (Math.random() - 0.5) * 50,
                    y + (Math.random() - 0.5) * 50
                );
            }, i * 50);
        }
    }

    static escapeButton(button) {
        const rect = button.getBoundingClientRect();
        const maxX = window.innerWidth - rect.width - 20;
        const maxY = window.innerHeight - rect.height - 20;
        
        const newX = Math.max(20, Math.random() * maxX);
        const newY = Math.max(20, Math.random() * maxY);
        
        button.style.position = 'fixed';
        button.style.left = `${newX}px`;
        button.style.top = `${newY}px`;
        button.style.zIndex = '1000';
        button.style.setProperty('--tx', `${newX - rect.left}px`);
        button.style.setProperty('--ty', `${newY - rect.top}px`);
        button.classList.add('button-escape');
    }

    static shrinkButton(button) {
        button.classList.add('button-shrink');
    }

    static disappearButton(button) {
        button.classList.add('button-disappear');
        setTimeout(() => {
            button.style.display = 'none';
        }, 500);
    }

    static createConfetti() {
        const container = document.getElementById('confetti');
        const colors = ['#FF5F8F', '#FF8DB2', '#FFB3C6', '#FFD1DC', '#FF6B9D'];
        const shapes = ['circle', 'square', 'heart'];

        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = color;
            piece.style.animationDelay = `${Math.random() * 2}s`;
            piece.style.animationDuration = `${2 + Math.random() * 2}s`;
            
            if (shape === 'circle') {
                piece.style.borderRadius = '50%';
            } else if (shape === 'heart') {
                piece.innerHTML = '❤️';
                piece.style.backgroundColor = 'transparent';
                piece.style.fontSize = '16px';
            }
            
            piece.style.width = `${6 + Math.random() * 8}px`;
            piece.style.height = `${6 + Math.random() * 8}px`;
            
            piece.classList.add('confetti-animation');
            container.appendChild(piece);
        }
    }

    static animateButtonPress(button) {
        button.classList.add('btn-press');
        setTimeout(() => button.classList.remove('btn-press'), 200);
    }
}

window.Animations = Animations;
