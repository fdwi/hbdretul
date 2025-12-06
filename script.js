const btn = document.getElementById('celebrateBtn');

function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
}

function fireConfetti() {
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const random = (min, max) => Math.random() * (max - min) + min;
    const particleCount = 50;

    confetti({
        angle: random(60, 120),
        spread: random(50, 70),
        particleCount: random(40, 80),
        origin: { y: 0.6 },
        colors: ['#FF9A9E', '#FECFEF', '#A18CD1', '#FBC2EB']
    });
}

function bigCelebration() {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const random = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#FF9A9E', '#FECFEF', '#A18CD1']
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#A18CD1', '#FBC2EB', '#fad0c4']
        }));
    }, 250);
}

let moveCount = 0;
const maxMoves = 5;
const texts = ["Eits gabisa! 😜", "Coba lagi! 🤣", "Kurang cepet! 🏃", "Sabar ya... 🤭", "Hampir kena! 🤏"];

function moveButton() {
    if (moveCount >= maxMoves) return;

    const isMobile = window.innerWidth < 768;
    const rangeX = isMobile ? 50 : 150;
    const rangeY = isMobile ? 80 : 100;

    const randomX = Math.random() * (rangeX * 2) - rangeX;
    const randomY = Math.random() * (rangeY * 2) - rangeY;

    btn.style.transform = `translate(${randomX}px, ${randomY}px)`;

    const randomText = texts[Math.floor(Math.random() * texts.length)];
    btn.querySelector('.btn-text').innerText = randomText;

    moveCount++;

    if (moveCount === maxMoves) {
        setTimeout(() => {
            btn.style.transform = 'translate(0, 0)';
            btn.querySelector('.btn-text').innerText = "Oke deh, Klik Aku! 🎁";
            btn.classList.add('surrender');
        }, 500);
    }
}

// Desktop: Run away on hover
btn.addEventListener('mouseover', () => {
    if (moveCount < maxMoves) {
        moveButton();
    }
});

// Mobile/Touch: Run away on tap (first few times)
btn.addEventListener('click', (e) => {
    if (moveCount < maxMoves) {
        e.preventDefault();
        moveButton();
    } else {
        const originalText = btn.querySelector('.btn-text').innerText;
        btn.querySelector('.btn-text').innerText = "Yay! 🥳";

        bigCelebration();

        // Show Wish Form
        setTimeout(() => {
            document.getElementById('wishForm').classList.add('visible');
            btn.style.display = 'none';
        }, 1000);
    }
});

// Wish Logic
const wishInput = document.getElementById('wishInput');
const sendWishBtn = document.getElementById('sendWishBtn');
const wishContainer = document.getElementById('wishContainer');

function createFloatingWish(text) {
    const wish = document.createElement('div');
    wish.classList.add('floating-wish');
    wish.innerText = text;

    // Random position
    const randomLeft = Math.random() * 70 + 15; // 15% to 85%
    const duration = Math.random() * 4 + 6; // 6s to 10s
    const delay = Math.random() * 0.5;

    wish.style.left = `${randomLeft}%`;
    wish.style.animationDuration = `${duration}s`;
    wish.style.animationDelay = `${delay}s`;

    wishContainer.appendChild(wish);

    // Remove after animation
    setTimeout(() => {
        wish.remove();
    }, (duration + delay) * 1000);
}

sendWishBtn.addEventListener('click', () => {
    const text = wishInput.value.trim();
    if (text) {
        createFloatingWish(text);
        wishInput.value = '';

        // Confetti burst for submitting
        confetti({
            origin: { y: 0.9 },
            spread: 60,
            particleCount: 30,
            colors: ['#FF9A9E', '#FECFEF', '#A18CD1']
        });
    }
});

// Allow Enter key
wishInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendWishBtn.click();
    }
});

// Initial greeting
window.addEventListener('load', () => {
    setTimeout(() => {
        fireConfetti();
    }, 800);
});

// Music Control
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isMusicPlaying = false;

// Try to play music on first user interaction
function tryPlayMusic() {
    if (!isMusicPlaying) {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.classList.remove('muted');
            musicToggle.innerText = '🔊';
        }).catch(err => {
            console.log('Autoplay prevented:', err);
        });
    }
}

// Toggle music on button click
musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.add('muted');
        musicToggle.innerText = '🔇';
    } else {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.classList.remove('muted');
            musicToggle.innerText = '🔊';
        }).catch(err => {
            alert('Tidak bisa memutar musik. Pastikan file birthday-song.mp3 ada di folder yang sama!');
        });
    }
});

// Try to play on any user interaction
document.body.addEventListener('click', tryPlayMusic, { once: true });
