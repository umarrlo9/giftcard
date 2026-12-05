const envelopes = document.querySelectorAll('.envelope[data-letter]');
const letters = document.querySelectorAll('.letter-message');
const nextButton = document.getElementById('next');
let activeEnvelope = null;
let activeLetter = null;

function closeLetter() {
    if (!activeEnvelope || !activeLetter) {
        return;
    }

    activeLetter.hidden = true;
    activeEnvelope.setAttribute('aria-expanded', 'false');
    activeEnvelope.focus();
    activeEnvelope = null;
    activeLetter = null;
}

envelopes.forEach((envelope) => {
    envelope.addEventListener('click', () => {
        const letter = document.getElementById(envelope.dataset.letter);
        if (!letter) {
            return;
        }

        if (!envelope.classList.contains('is-opened')) {
            envelope.classList.add('is-opened');
            envelope.setAttribute('aria-label', `Opened: ${envelope.textContent.trim()}`);

            if (document.querySelectorAll('.envelope[data-letter]:not(.is-opened)').length === 0) {
                nextButton.hidden = false;
            }
        }

        activeEnvelope = envelope;
        activeLetter = letter;
        envelope.setAttribute('aria-expanded', 'true');
        letter.hidden = false;
        letter.querySelector('.close-letter').focus();
    });
});

letters.forEach((letter) => {
    letter.querySelector('.close-letter').addEventListener('click', closeLetter);
    letter.addEventListener('click', (event) => {
        if (event.target === letter) {
            closeLetter();
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeLetter();
    } else if (event.key === 'Tab' && activeLetter) {
        event.preventDefault();
        activeLetter.querySelector('.close-letter').focus();
    }
});