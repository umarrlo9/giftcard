const nextBtn = document.getElementById("next");

nextBtn.addEventListener("click", () => {
    window.location.href = nextBtn.dataset.nextPage || "./index2.html";
});