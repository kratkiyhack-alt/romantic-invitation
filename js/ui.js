class UI {
    static init() {
        this.bindMainScreen();
        this.bindConfirmationScreen();
        this.bindFoodScreen();
        this.bindDateTimeScreen();
    }

    static bindMainScreen() {
        const btnYes = document.getElementById('btnYes');
        const btnNo = document.getElementById('btnNo');

        btnYes.addEventListener('click', () => {
            Animations.animateButtonPress(btnYes);
            setTimeout(() => {
                Pages.navigateTo(2);
            }, 300);
        });

        btnNo.addEventListener('click', (e) => {
            this.handleNoButtonClick(btnNo, e);
        });
    }

    static handleNoButtonClick(button, event) {
        const state = window.app.getState();
        state.noButtonClicks++;
        window.app.setState(state);

        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        Animations.createKiss(x, y);
        Animations.createMultipleHearts(x, y, 5);

        if (state.noButtonClicks >= 15) {
            Animations.disappearButton(button);
        } else if (state.noButtonClicks >= 10) {
            Animations.shrinkButton(button);
            setTimeout(() => {
                Animations.escapeButton(button);
            }, 300);
        } else if (state.noButtonClicks >= 5) {
            Animations.shrinkButton(button);
            setTimeout(() => {
                Animations.escapeButton(button);
            }, 300);
        } else {
            setTimeout(() => {
                Animations.escapeButton(button);
            }, 200);
        }
    }

    static bindConfirmationScreen() {
        const btnConfirm = document.getElementById('btnConfirm');

        btnConfirm.addEventListener('click', () => {
            Animations.animateButtonPress(btnConfirm);
            setTimeout(() => {
                Pages.navigateTo(3);
            }, 300);
        });
    }

    static bindFoodScreen() {
        const foodCards = document.querySelectorAll('.food-card');
        const btnNext = document.getElementById('btnFoodNext');

        foodCards.forEach(card => {
            card.addEventListener('click', () => {
                foodCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                
                const food = card.dataset.food;
                window.app.setState({ selectedFood: food });
            });
        });

        btnNext.addEventListener('click', () => {
            const state = window.app.getState();
            if (state.selectedFood) {
                Animations.animateButtonPress(btnNext);
                setTimeout(() => {
                    Pages.navigateTo(4);
                }, 300);
            }
        });
    }

    static bindDateTimeScreen() {
        this.initCalendar();
        this.initTimeSelector();
        
        const btnNext = document.getElementById('btnDateTimeNext');
        
        btnNext.addEventListener('click', () => {
            const state = window.app.getState();
            if (state.selectedDate && state.selectedTime) {
                Animations.animateButtonPress(btnNext);
                setTimeout(() => {
                    this.updateFinalScreen();
                    Pages.navigateTo(5);
                    Animations.createConfetti();
                }, 300);
            }
        });
    }

    static initCalendar() {
        const calendarDays = document.getElementById('calendarDays');
        const calendarMonth = document.getElementById('calendarMonth');
        const prevBtn = document.getElementById('calendarPrev');
        const nextBtn = document.getElementById('calendarNext');

        let currentDate = new Date();
        let displayMonth = currentDate.getMonth();
        let displayYear = currentDate.getFullYear();

        const months = [
            'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
            'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
        ];

        function renderCalendar() {
            calendarMonth.textContent = `${months[displayMonth]} ${displayYear}`;
            calendarDays.innerHTML = '';

            const firstDay = new Date(displayYear, displayMonth, 1);
            const lastDay = new Date(displayYear, displayMonth + 1, 0);
            const startDay = (firstDay.getDay() + 6) % 7;

            for (let i = 0; i < startDay; i++) {
                const emptyDay = document.createElement('button');
                emptyDay.className = 'calendar-day other-month';
                emptyDay.disabled = true;
                calendarDays.appendChild(emptyDay);
            }

            for (let day = 1; day <= lastDay.getDate(); day++) {
                const dayBtn = document.createElement('button');
                dayBtn.className = 'calendar-day';
                dayBtn.textContent = day;
                
                const date = new Date(displayYear, displayMonth, day);
                if (date < currentDate.setHours(0, 0, 0, 0)) {
                    dayBtn.disabled = true;
                }

                dayBtn.addEventListener('click', () => {
                    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                    dayBtn.classList.add('selected');
                    
                    const selectedDate = new Date(displayYear, displayMonth, day);
                    window.app.setState({ selectedDate });
                });

                calendarDays.appendChild(dayBtn);
            }
        }

        prevBtn.addEventListener('click', () => {
            displayMonth--;
            if (displayMonth < 0) {
                displayMonth = 11;
                displayYear--;
            }
            renderCalendar();
        });

        nextBtn.addEventListener('click', () => {
            displayMonth++;
            if (displayMonth > 11) {
                displayMonth = 0;
                displayYear++;
            }
            renderCalendar();
        });

        renderCalendar();
    }

    static initTimeSelector() {
        const timeBtns = document.querySelectorAll('.time-btn');

        timeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                timeBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                
                const time = btn.dataset.time;
                window.app.setState({ selectedTime: time });
            });
        });
    }

    static updateFinalScreen() {
        const state = window.app.getState();
        const finalDate = document.getElementById('finalDate');
        const finalTime = document.getElementById('finalTime');

        if (state.selectedDate) {
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            finalDate.textContent = state.selectedDate.toLocaleDateString('ru-RU', options);
        }

        if (state.selectedTime) {
            finalTime.textContent = state.selectedTime;
        }
    }
}

window.UI = UI;
