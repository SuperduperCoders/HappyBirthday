// Create confetti
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ffa07a', '#ff9ff3'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.cssText = `
            position: absolute;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: ${Math.random() * 0.8 + 0.2};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation: confetti-fall ${Math.random() * 3 + 3}s linear ${Math.random() * 2}s infinite;
            transform: rotate(${Math.random() * 360}deg);
        `;
        confettiContainer.appendChild(confetti);
    }
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(0) rotate(0deg);
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(style);

// Initialize confetti on page load
window.addEventListener('load', createConfetti);

// Add click interaction to blow out the candle
const cake = document.querySelector('.cake');
const flame = document.querySelector('.flame');

cake.addEventListener('click', function() {
    flame.style.animation = 'blowOut 0.5s ease-out forwards';
    setTimeout(() => {
        flame.style.display = 'none';
        
        // Add celebration effect
        const celebration = document.createElement('div');
        celebration.textContent = '🎉 Wish granted! 🎉';
        celebration.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3em;
            color: #ff6b6b;
            font-weight: bold;
            z-index: 1000;
            animation: celebrate 2s ease-out forwards;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        `;
        document.body.appendChild(celebration);
        
        setTimeout(() => {
            celebration.remove();
            flame.style.display = 'block';
            flame.style.animation = 'flicker 0.3s ease-in-out infinite alternate';
        }, 2000);
    }, 500);
});

// Add blow out animation
const blowOutStyle = document.createElement('style');
blowOutStyle.textContent = `
    @keyframes blowOut {
        0% {
            transform: translateX(-50%) scale(1);
            opacity: 1;
        }
        50% {
            transform: translateX(-50%) scale(1.5);
            opacity: 0.5;
        }
        100% {
            transform: translateX(-50%) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes celebrate {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(blowOutStyle);

// Add hover effect to title
const title = document.querySelector('.title');
title.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) rotate(2deg)';
    this.style.transition = 'transform 0.3s ease';
});

title.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
});

// Music toggle functionality
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

musicBtn.addEventListener('click', function() {
    if (!isPlaying) {
        // Play birthday song (using Web Audio API to create a simple melody)
        playBirthdaySong();
        musicBtn.textContent = '🔇 Stop Music';
        musicBtn.style.background = 'linear-gradient(135deg, #4ecdc4, #44a08d)';
    } else {
        stopMusic();
        musicBtn.textContent = '🎵 Play Music';
        musicBtn.style.background = 'linear-gradient(135deg, #ff6b6b, #ffa500)';
    }
    isPlaying = !isPlaying;
});

// Simple birthday melody using Web Audio API
let audioContext;
let oscillators = [];

function playBirthdaySong() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Happy Birthday melody notes (simplified)
    const notes = [
        {freq: 262, duration: 0.4}, // C
        {freq: 262, duration: 0.4}, // C
        {freq: 294, duration: 0.8}, // D
        {freq: 262, duration: 0.8}, // C
        {freq: 349, duration: 0.8}, // F
        {freq: 330, duration: 1.6}, // E
    ];
    
    let time = audioContext.currentTime;
    notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + note.duration);
        
        oscillator.start(time);
        oscillator.stop(time + note.duration);
        
        time += note.duration;
        oscillators.push(oscillator);
    });
    
    // Loop the song
    setTimeout(() => {
        if (isPlaying) {
            playBirthdaySong();
        }
    }, time * 1000);
}

function stopMusic() {
    oscillators.forEach(osc => {
        try {
            osc.stop();
        } catch (e) {
            // Oscillator already stopped
        }
    });
    oscillators = [];
    if (audioContext) {
        audioContext.close();
    }
}

// Surprise button functionality
const surpriseBtn = document.getElementById('surpriseBtn');
surpriseBtn.addEventListener('click', function() {
    // Create fireworks effect
    createFireworks();
    
    // Show special message
    const surpriseMsg = document.createElement('div');
    surpriseMsg.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.98);
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            z-index: 10000;
            text-align: center;
            max-width: 500px;
            animation: popIn 0.5s ease-out;
        ">
            <h2 style="color: #ff6b6b; font-size: 2.5em; margin-bottom: 20px;">🎉 You're Amazing! 🎉</h2>
            <p style="font-size: 1.3em; color: #555; line-height: 1.6;">
                You've touched so many lives with your teaching!<br>
                Your wisdom, kindness, and dedication make the world a better place!<br>
                <strong style="color: #764ba2;">We are so lucky to have you!</strong>
            </p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                margin-top: 20px;
                padding: 10px 30px;
                background: #764ba2;
                color: white;
                border: none;
                border-radius: 25px;
                font-size: 1.1em;
                cursor: pointer;
                transition: all 0.3s;
            " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                Close 💕
            </button>
        </div>
    `;
    document.body.appendChild(surpriseMsg);
    
    // Animate button
    surpriseBtn.style.transform = 'scale(0)';
    setTimeout(() => {
        surpriseBtn.style.transform = 'scale(1)';
    }, 3000);
});

// Fireworks effect
function createFireworks() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 50 + 25}%;
                z-index: 9999;
            `;
            
            for (let j = 0; j < 20; j++) {
                const particle = document.createElement('div');
                const angle = (Math.PI * 2 * j) / 20;
                const velocity = 100;
                const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ffa07a', '#ff9ff3'];
                
                particle.style.cssText = `
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    animation: explode 1s ease-out forwards;
                    --tx: ${Math.cos(angle) * velocity}px;
                    --ty: ${Math.sin(angle) * velocity}px;
                `;
                firework.appendChild(particle);
            }
            
            document.body.appendChild(firework);
            setTimeout(() => firework.remove(), 1000);
        }, i * 300);
    }
}

// Explosion animation
const explosionStyle = document.createElement('style');
explosionStyle.textContent = `
    @keyframes explode {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes popIn {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(explosionStyle);
