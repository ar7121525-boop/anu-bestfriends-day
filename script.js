document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const secretLetter = document.getElementById('secretLetter');
    
    if (envelope) {
        envelope.addEventListener('click', () => {
            const cover = envelope.querySelector('.envelope-cover');
            
            if (secretLetter.classList.contains('hidden')) {
                secretLetter.classList.remove('hidden');
                cover.innerHTML = '<span>Here is your letter! 💌</span>';
                envelope.style.backgroundColor = '#fce7f3';
                
                // Fire confetti!
                shootConfetti();
            } else {
                secretLetter.classList.add('hidden');
                cover.innerHTML = '<span>Tap to Open</span>';
                envelope.style.backgroundColor = '#fbcfe8';
            }
        });
    }
});

// Fun Interactivity: Confetti Generator
function shootConfetti() {
    const colors = ['#ec4899', '#fbcfe8', '#fcd34d', '#34d399', '#60a5fa'];
    
    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');
        
        // Randomize position, color, and fall speed
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.opacity = Math.random() + 0.5;
        
        // Randomize shape (some squares, some circles)
        if (Math.random() > 0.5) confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        // Remove confetti from DOM after animation finishes to keep site fast
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
// --- Music Player Logic ---
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (music && musicBtn) {
    // Check memory to see if music was playing on the previous page
    const isPlaying = sessionStorage.getItem('musicPlaying') === 'true';
    const savedTime = sessionStorage.getItem('musicTime') || 0;

    // Set the song to where it left off
    music.currentTime = parseFloat(savedTime);

    if (isPlaying) {
        // If it was playing, try to keep playing it
        music.play().then(() => {
            musicBtn.innerHTML = '🔊 Pause';
            musicBtn.classList.add('playing');
        }).catch(() => {
            // Browsers block autoplay if the user hasn't tapped the new page yet
            sessionStorage.setItem('musicPlaying', 'false');
            musicBtn.innerHTML = '🎵 Play Music';
        });
    }

    // Save the song's timestamp right before she navigates to another page
    window.addEventListener('beforeunload', () => {
        sessionStorage.setItem('musicTime', music.currentTime);
    });

    // Handle play/pause button clicks
    musicBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            musicBtn.innerHTML = '🔊 Pause';
            musicBtn.classList.add('playing');
            sessionStorage.setItem('musicPlaying', 'true');
        } else {
            music.pause();
            musicBtn.innerHTML = '🎵 Play Music';
            musicBtn.classList.remove('playing');
            sessionStorage.setItem('musicPlaying', 'false');
        }
    });
}