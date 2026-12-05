const stars = document.querySelectorAll('.star[data-message]');
const nextBtn = document.getElementById('next');
let activeStar = null;
let activeMessage = null;

nextBtn.addEventListener('click', () => {
    window.location.href = 'index6.html'
});

function closeMessage() {
    if (!activeMessage || !activeStar) {
        return;
    }

    activeMessage.hidden = true;
    activeStar.classList.add('is-read');
    activeStar.focus();
    activeMessage = null;
    activeStar = null;

    const unreadStars = document.querySelectorAll('.star[data-message]:not(.is-read)');
    if (unreadStars.length === 0) {
        nextBtn.hidden = false;
    }
}

stars.forEach((star) => {
    star.addEventListener('click', () => {
        const message = document.getElementById(star.dataset.message);
        if (!message) {
            return;
        }

        activeStar = star;
        activeMessage = message;
        message.hidden = false;
        message.querySelector('.close-message').focus();
    });
});

document.querySelectorAll('.message').forEach((message) => {
    message.querySelector('.close-message').addEventListener('click', closeMessage);

    message.addEventListener('click', (event) => {
        if (event.target === message) {
            closeMessage();
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeMessage();
    }
});