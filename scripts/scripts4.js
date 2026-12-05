const chapters = document.querySelectorAll('.story-chapter');
const endingText = document.getElementById('ending-text');
const readLetterButton = document.getElementById('read-letter');
const letter = document.getElementById('letter');
const nextPageButton = document.getElementById('nextPage');

function showChapter(chapterId) {
    chapters.forEach((chapter) => {
        chapter.classList.remove('is-entering');
        chapter.hidden = chapter.id !== chapterId;
    });

    const activeChapter = document.getElementById(chapterId);
    requestAnimationFrame(() => activeChapter.classList.add('is-entering'));
}

document.getElementById('chapter1').addEventListener('click', (event) => {
    const nextChapter = event.target.closest('button[data-next]');
    if (nextChapter) {
        showChapter(nextChapter.dataset.next);
    }
});

['chapter2', 'chapter2-2'].forEach((chapterId) => {
    document.getElementById(chapterId).addEventListener('click', (event) => {
        const choiceButton = event.target.closest('button[data-choice]');
        if (!choiceButton) {
            return;
        }

        endingText.textContent = `You chose to ${choiceButton.dataset.choice}. Both paths lead to a bridge made of stars. At its end, someone has left a letter with your name on it.`;
        showChapter('endChapter');
    });
});

readLetterButton.addEventListener('click', () => {
    endingText.hidden = true;
    readLetterButton.hidden = true;
    letter.hidden = false;
    requestAnimationFrame(() => letter.classList.add('is-entering'));
});

nextPageButton.addEventListener('click', () => {
    window.location.href = 'index5.html';
});

showChapter('chapter1');