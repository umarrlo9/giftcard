const countdown = document.getElementById('countdown');
const container = document.querySelector('.container');
const nextPageButton = document.getElementById('nextPage');
let secondsRemaining = 16;

countdown.textContent = `Surprise in ${secondsRemaining}...`;

const countdownTimer = window.setInterval(() => {
    secondsRemaining -= 1;
    if (secondsRemaining > 0) {
        countdown.textContent = `Surprise in ${secondsRemaining}...`;
        return;
    }

    window.clearInterval(countdownTimer);
    countdown.classList.add('is-hidden');
    container.classList.add('is-visible');
}, 1000);

nextPageButton.addEventListener('click', () => {
    window.location.href = 'index3.html';
});