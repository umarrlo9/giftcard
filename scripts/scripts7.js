const REVEAL_AT = 95;
const BRUSH_SIZE = 24;
const MAX_PIXEL_RATIO = 2;

const canvas = document.getElementById('cv');
const context = canvas.getContext('2d', { willReadFrequently: true });
const status = document.getElementById('scratch-status');
const lastSurpriseButton = document.getElementById('last-surprise');
const confettiLayer = document.getElementById('confetti');

let drawing = false;
let completed = false;
let lastPoint = null;
let moves = 0;

function paintCover(width, height) {
    context.globalCompositeOperation = 'source-over';
    context.fillStyle = '#b8a6e8';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#5b3f8f';
    context.font = `bold ${Math.max(18, Math.min(24, width / 13))}px Arial`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('Scratch here', width / 2, height / 2);
}

function resizeCanvas(preserveScratch) {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
        return;
    }

    let previousCanvas = null;
    if (preserveScratch && canvas.width && canvas.height) {
        previousCanvas = document.createElement('canvas');
        previousCanvas.width = canvas.width;
        previousCanvas.height = canvas.height;
        previousCanvas.getContext('2d').drawImage(canvas, 0, 0);
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (previousCanvas) {
        context.globalCompositeOperation = 'source-over';
        context.drawImage(
            previousCanvas,
            0,
            0,
            previousCanvas.width,
            previousCanvas.height,
            0,
            0,
            bounds.width,
            bounds.height
        );
    } else {
        paintCover(bounds.width, bounds.height);
    }
}

function getPoint(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top
    };
}

function scratchTo(point) {
    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = BRUSH_SIZE * 2;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();

    if (lastPoint) {
        context.moveTo(lastPoint.x, lastPoint.y);
        context.lineTo(point.x, point.y);
        context.stroke();
    } else {
        context.arc(point.x, point.y, BRUSH_SIZE, 0, Math.PI * 2);
        context.fill();
    }
    lastPoint = point;

    moves += 1;
    if (moves % 8 === 0) {
        checkProgress();
    }
}

function checkProgress() {
    if (completed) {
        return;
    }

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const stride = 8;
    let checked = 0;
    let cleared = 0;

    for (let y = 0; y < pixels.height; y += stride) {
        for (let x = 0; x < pixels.width; x += stride) {
            const alpha = pixels.data[(y * pixels.width + x) * 4 + 3];
            checked += 1;
            if (alpha < 24) {
                cleared += 1;
            }
        }
    }

    if (checked && (cleared / checked) * 100 >= REVEAL_AT) {
        revealPrize();
    }
}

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
        sticker.style.setProperty('--delay', `${Math.random() * 1.5}s`);
        sticker.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
        sticker.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
        sticker.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        sticker.addEventListener('animationend', () => sticker.remove(), { once: true });
        confettiLayer.appendChild(sticker);
    }
}

function revealPrize() {
    if (completed) {
        return;
    }

    completed = true;
    drawing = false;
    canvas.classList.add('gone');
    canvas.setAttribute('aria-hidden', 'true');
    status.textContent = 'You revealed your prize!';
    lastSurpriseButton.hidden = false;
    addConfetti();
}

function finishStroke() {
    if (!drawing) {
        return;
    }
    drawing = false;
    lastPoint = null;
    checkProgress();
}

canvas.addEventListener('pointerdown', (event) => {
    if (completed) {
        return;
    }

    event.preventDefault();
    drawing = true;
    lastPoint = null;
    canvas.setPointerCapture(event.pointerId);
    scratchTo(getPoint(event));
});

canvas.addEventListener('pointermove', (event) => {
    if (drawing && !completed) {
        event.preventDefault();
        scratchTo(getPoint(event));
    }
});
lastSurpriseButton.addEventListener('click', ()=> {
    window.location.href = 'index8.html'
});

canvas.addEventListener('pointerup', finishStroke);
canvas.addEventListener('pointercancel', finishStroke);
canvas.addEventListener('lostpointercapture', finishStroke);

let resizeFrame = 0;
window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => resizeCanvas(true));
});

resizeCanvas(false);
