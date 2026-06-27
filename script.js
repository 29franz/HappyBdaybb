// Gallery Data
const galleryData = [
    {
        image: "The Beginning.jpg",
        title: "The Beginning",
        text: "Every moment with you feels like magic. I remember the day we met like it was yesterday...😊"
    },
    {
        image: "Our Adventure.jpg",
        title: "Our Adventures",
        text: "I cherish all our memories together. Every trip, every laugh, every small moment. 📸"
    },
    {
        image: "My happiness.jpg",
        title: "My Happiness",
        text: "You make me the happiest person alive. Just seeing your smile brightens my entire day.😁"
    },
    {
        image: "To forever.jpg",
        title: "To Forever",
        text: "I love you more than words can say. Happy Birthday po! Let's make more beautiful memories together. 🎂🎉"
    }
];

// Initialize background animations
function createBackgroundAnimations() {
    const container = document.getElementById('bg-animations');
    
    // Create Hearts
    for(let i = 0; i < 25; i++) {
        let heart = document.createElement('div');
        heart.className = 'heart';  
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        let scale = Math.random() * 0.5 + 0.5;
        heart.style.transform = `scale(${scale}) rotate(-45deg)`;
        container.appendChild(heart);
    }

    // Butterfly colors: pairs of [light color, dark color] for the gradient
    const butterflyColors = [
        ['#ffb6c1', '#ff69b4'], // Pink
        ['#ff9999', '#ff0000'], // Red
        ['#d8b4e2', '#800080'], // Purple
        ['#a0c4ff', '#0000ff'], // Blue
        ['#fdffb6', '#ffa500'], // Yellow/Orange
        ['#caffbf', '#008000'], // Green
        ['#ffc6ff', '#9d4edd']  // Deep Purple
    ];

    // Create Butterflies
    for(let i = 0; i < 15; i++) {
        let butterfly = document.createElement('div');
        butterfly.className = 'butterfly';
        butterfly.style.left = Math.random() * 100 + 'vw';
        butterfly.style.animationDuration = (Math.random() * 8 + 8) + 's';
        butterfly.style.animationDelay = (Math.random() * 5) + 's';
        
        // Pick a random color pair for this butterfly
        let colors = butterflyColors[Math.floor(Math.random() * butterflyColors.length)];
        let bgStyle = `radial-gradient(circle, ${colors[0]}, ${colors[1]})`;
        
        let wingLeft = document.createElement('div');
        wingLeft.className = 'wing wing-left';
        wingLeft.style.background = bgStyle;

        let wingRight = document.createElement('div');
        wingRight.className = 'wing wing-right';
        wingRight.style.background = bgStyle;
        
        butterfly.appendChild(wingLeft);
        butterfly.appendChild(wingRight);
        container.appendChild(butterfly);
    }
}

createBackgroundAnimations();

// 1. Intro Sequence
function startJourney() {
    const startScreen = document.getElementById('start-screen');
    startScreen.style.opacity = '0';
    setTimeout(() => startScreen.classList.add('hidden'), 1000);

    const scene = document.getElementById('scene');
    scene.classList.remove('hidden');

    // Show the unlock button after a short delay to let them admire the spinning frame
    setTimeout(() => {
        const btn = document.getElementById('start-celebration-btn');
        btn.classList.remove('hidden');
    }, 2000);
}

// 2. Unlock Scroll & Load Gallery
function unlockScroll() {
    // Unlock Body
    document.body.classList.remove('locked');

    // Populate Gallery
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = ''; // Clear just in case
    
    galleryData.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${item.image}" onerror="this.src='https://via.placeholder.com/300x300/e0b0ff/ffffff?text=Picture+${index+1}'">`;
        div.onclick = () => openModal(item);
        grid.appendChild(div);
    });

    // Scroll to Gallery
    document.getElementById('gallery-section').scrollIntoView({ behavior: 'smooth' });
    
    // Pop confetti
    triggerConfetti();
}

// 3. Modal Logic
function openModal(data) {
    document.getElementById('modal-img').src = data.image;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-body').innerText = data.text;
    
    // Fallback for image
    document.getElementById('modal-img').onerror = function() {
        this.src = 'https://via.placeholder.com/300x300/e0b0ff/ffffff?text=Missing+Picture';
    };

    document.getElementById('letter-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('letter-modal').classList.add('hidden');
}

// 5. Final Message / Surprise Flow Logic
function startSurpriseFlow() {
    const btn = document.getElementById('wait-more-btn');
    const flowContainer = document.getElementById('surprise-flow-container');
    
    btn.style.display = 'none';
    flowContainer.classList.remove('hidden');
    
    setTimeout(() => {
        flowContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function nextSurprise(step) {
    // Hide all steps
    document.querySelectorAll('.surprise-step').forEach(el => el.classList.add('hidden'));
    
    // Show target step
    const nextStep = document.getElementById('surprise-step-' + step);
    nextStep.classList.remove('hidden');
    
    setTimeout(() => {
        nextStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function dodgeNo() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 100 - 50;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}

function openEnvelope() {
    const envelope = document.getElementById('the-envelope');
    const finalContainer = document.getElementById('final-message-container');
    const hint = document.querySelector('.envelope-hint');

    if(envelope.classList.contains('opened')) return; // already open

    // Animate flap open
    envelope.classList.add('opened');
    if(hint) hint.style.opacity = '0';

    // Show the letter after flap opens
    setTimeout(() => {
        finalContainer.classList.remove('hidden');
        setTimeout(() => {
            finalContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
            triggerConfetti();
            setTimeout(triggerConfetti, 1000); // Double pop
        }, 100);
    }, 800); // wait for flap transition
}

// Confetti Utility
function triggerConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) { return Math.random() * (max - min) + min; }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) { return clearInterval(interval); }
        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
