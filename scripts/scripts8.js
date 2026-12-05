const giftButton = document.getElementById('gift-trigger');
const letterPanel = document.getElementById('letter-panel');
const letterCard = letterPanel.querySelector('.finalLetter');
const closeLetterButton = letterPanel.querySelector('.close-letter');
const confettiLayer = document.getElementById('confetti');
let hasCelebrated = false;

function addConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const stickers = ['✦', '★', '♥', '🎉', '🎈', '✨'];
    const colors = ['#ffe66d', '#ff6bcb', '#b48cff', '#8cf4ff', '#ffffff'];

    for (let index = 0; index < 72; index += 1) {
        const sticker = document.createElement('span');
        sticker.className = 'confetti-sticker';
        sticker.textContent = stickers[Math.floor(Math.random() * stickers.length)];
        sticker.style.setProperty('--left', `${Math.random() * 100}%`);
        sticker.style.setProperty('--size', `${14 + Math.random() * 20}px`);
        sticker.style.setProperty('--duration', `${3 + Math.random() * 3}s`);
        sticker.style.setProperty('--delay', `${Math.random() * 1.4}s`);
        sticker.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
        sticker.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
        sticker.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        sticker.addEventListener('animationend', () => sticker.remove(), { once: true });
        confettiLayer.appendChild(sticker);
    }
}

function openLetter() {
    giftButton.classList.add('is-open');
    giftButton.setAttribute('aria-expanded', 'true');
    letterPanel.hidden = false;

    if (!hasCelebrated) {
        addConfetti();
        hasCelebrated = true;
    }

    requestAnimationFrame(() => closeLetterButton.focus());
}

function closeLetter() {
    letterPanel.hidden = true;
    giftButton.setAttribute('aria-expanded', 'false');
    giftButton.focus();
}

giftButton.addEventListener('click', openLetter);
closeLetterButton.addEventListener('click', closeLetter);

letterPanel.addEventListener('click', (event) => {
    if (event.target === letterPanel) {
        closeLetter();
    }
});

document.addEventListener('keydown', (event) => {
    if (letterPanel.hidden) {
        return;
    }

    if (event.key === 'Escape') {
        closeLetter();
        return;
    }

    if (event.key === 'Tab') {
        const focusableElements = letterCard.querySelectorAll('button:not([disabled]), a[href]');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});