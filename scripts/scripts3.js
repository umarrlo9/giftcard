const questions = [
    {
        text: 'What am I always in crisis of?',
        answer: 'internet',
        options: ['Internet', 'Money', 'Time']
    },
    {
        text: "What's your favourite game?",
        answer: 'mobile legends',
        hint: 'A popular 5v5 mobile battle arena.'
    },
    {
        text: 'What is your favourite type of game?',
        answer: 'horror',
        hint: 'A spooky genre made to give you a scare.'
    }
];

const progressItems = document.querySelectorAll('#progress span');
const questionCount = document.getElementById('question-count');
const questionText = document.getElementById('question-text');
const completionMessage = document.getElementById('completion-message');
const completionTwist = document.getElementById('completion-twist');
const completionTease = document.getElementById('completion-tease');
const answerArea = document.getElementById('answer-area');
const questionHint = document.getElementById('question-hint');
const feedback = document.getElementById('feedback');
const continueButton = document.getElementById('continue-button');
let currentQuestion = 0;
let incorrectAnswers = 0;

function answerQuestion(answer) {
    const question = questions[currentQuestion];
    const isCorrect = answer.trim().toLowerCase() === question.answer;
    if (!isCorrect) {
        incorrectAnswers += 1;
    }
    const progressItem = progressItems[currentQuestion];

    progressItem.textContent = isCorrect ? '✓' : '✗';
    progressItem.classList.add(isCorrect ? 'correct' : 'incorrect');
    progressItem.setAttribute(
        'aria-label',
        `Question ${currentQuestion + 1} ${isCorrect ? 'correct' : 'incorrect'}`
    );
    feedback.textContent = isCorrect ? 'Correct!' : 'Not quite!';
    feedback.style.color = isCorrect ? '#8cff9b' : '#ff9b9b';
    answerArea.replaceChildren();
    continueButton.hidden = false;
}

function showQuestion() {
    const question = questions[currentQuestion];
    questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    questionText.textContent = question.text;
    questionText.hidden = false;
    completionMessage.hidden = true;
    completionTwist.hidden = true;
    completionTease.hidden = true;
    questionHint.hidden = !question.hint;
    questionHint.textContent = question.hint ? `Hint = ${question.hint}` : '';
    feedback.textContent = '';
    continueButton.hidden = true;
    answerArea.replaceChildren();

    if (question.options) {
        question.options.forEach((option) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = option;
            button.addEventListener('click', () => answerQuestion(option));
            answerArea.appendChild(button);
        });
        return;
    }

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Type your answer';
    input.setAttribute('aria-label', 'Type your answer');

    const submitButton = document.createElement('button');
    submitButton.type = 'button';
    submitButton.textContent = 'Submit';
    submitButton.addEventListener('click', () => {
        if (input.value.trim()) {
            answerQuestion(input.value);
        } else {
            feedback.textContent = 'Please enter an answer.';
            feedback.style.color = '#ff9b9b';
        }
    });

    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            submitButton.click();
        }
    });

    answerArea.append(input, submitButton);
}

continueButton.addEventListener('click', () => {
    if (currentQuestion >= questions.length) {
        window.location.href = 'index4.html';
        return;
    }

    currentQuestion += 1;
    if (currentQuestion === questions.length) {
        questionCount.textContent = '';
        const hasIncorrectAnswers = incorrectAnswers > 0;
        questionText.hidden = hasIncorrectAnswers;
        questionText.textContent = 'You know as very well!';
        completionMessage.hidden = hasIncorrectAnswers;
        completionTwist.hidden = incorrectAnswers !== 1;
        completionTease.hidden = incorrectAnswers < 2;
        answerArea.replaceChildren();
        feedback.textContent = '';
        continueButton.textContent = 'Continue!';
        continueButton.hidden = false;
        return;
    }
    showQuestion();
});

showQuestion();