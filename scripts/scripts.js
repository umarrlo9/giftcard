const submitBtn = document.getElementById('submitBtn');
const input = document.getElementById('input');
const message = document.getElementById('message');

submitBtn.addEventListener('click', () => {
    if (input.value.trim().toLowerCase() === 'roblox') {
        let countdown = 3;
        message.textContent = `Correct! Redirecting in ${countdown}...`;
        message.style.color = 'green';
        submitBtn.disabled = true;

        const countdownTimer = setInterval(() => {
            countdown -= 1;
            if (countdown === 0) {
                clearInterval(countdownTimer);
                document.body.classList.add('slide-out');
                setTimeout(() => {
                    window.location.href = 'index2.html';
                }, 600);
            } else {
                message.textContent = `Correct! Redirecting in ${countdown}...`;
            }
        }, 1000);
    } else {
        message.textContent = 'Try again!';
        message.style.color = 'red';
    }
});