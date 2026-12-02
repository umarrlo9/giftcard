const hearts = Array.from(document.querySelectorAll(".heart2"));
const heartContainer = document.querySelector(".container");
const previousHeartButton = document.querySelector("#previous-heart");
const nextHeartButton = document.querySelector("#next-heart");
const nextBtn = document.querySelector("#next");
let currentHeart = 0;

function scrollToHeart(index) {
    currentHeart = index;
    hearts[currentHeart].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });
    updateButtons();
}

function updateButtons() {
    previousHeartButton.disabled = currentHeart === 0;
    nextHeartButton.disabled = currentHeart === hearts.length - 1;
}

function updateCurrentHeart() {
    const containerCenter = heartContainer.getBoundingClientRect().left + heartContainer.clientWidth / 2;
    currentHeart = hearts.reduce((closestIndex, heart, index) => {
        const heartCenter = heart.getBoundingClientRect().left + heart.offsetWidth / 2;
        const closestCenter = hearts[closestIndex].getBoundingClientRect().left
            + hearts[closestIndex].offsetWidth / 2;

        return Math.abs(heartCenter - containerCenter) < Math.abs(closestCenter - containerCenter)
            ? index
            : closestIndex;
    }, 0);
    updateButtons();
}

previousHeartButton.addEventListener("click", () => {
    if (currentHeart > 0) {
        scrollToHeart(currentHeart - 1);
    }
});

nextHeartButton.addEventListener("click", () => {
    if (currentHeart < hearts.length - 1) {
        scrollToHeart(currentHeart + 1);
    }
});

nextBtn.addEventListener("click", () => {
    window.location.href = "index4.html";
});

heartContainer.addEventListener("scroll", updateCurrentHeart, { passive: true });
updateButtons();