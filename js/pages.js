class Pages {
    static init() {
        this.currentScreen = 1;
    }

    static navigateTo(screenNumber) {
        const currentScreenEl = document.getElementById(`screen${this.currentScreen}`);
        const nextScreenEl = document.getElementById(`screen${screenNumber}`);

        if (!currentScreenEl || !nextScreenEl) return;

        currentScreenEl.classList.remove('active');
        currentScreenEl.classList.add('screen-transition-exit');

        setTimeout(() => {
            currentScreenEl.classList.remove('screen-transition-exit');
            nextScreenEl.classList.add('active');
            nextScreenEl.classList.add('screen-transition-enter');
            
            setTimeout(() => {
                nextScreenEl.classList.remove('screen-transition-enter');
            }, 400);
        }, 400);

        this.currentScreen = screenNumber;
        window.app.setState({ currentScreen: screenNumber });
    }
}

window.Pages = Pages;
