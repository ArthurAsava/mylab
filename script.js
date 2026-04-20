// DOM Element Selectors
const audio = document.getElementById('audio-element');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const muteBtn = document.getElementById('mute-btn');
const volSlider = document.getElementById('volume-slider');
const statusMsg = document.getElementById('display-status');
const timeDisplay = document.getElementById('time-display');

// 1. Playback Controls
playBtn.addEventListener('click', () => {
    audio.play();
    statusMsg.innerText = "Playing";
});

pauseBtn.addEventListener('click', () => {
    audio.pause();
    statusMsg.innerText = "Paused";
});

// 2. Volume Control
volSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// 3. Additional Features: Mute Toggle
muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.innerText = audio.muted ? "Unmute" : "Mute";
    muteBtn.style.color = audio.muted ? "#ff4b2b" : "white";
});

// 4. Additional Features: Current Time Display
audio.addEventListener('timeupdate', () => {
    const minutes = Math.floor(audio.currentTime / 60);
    const seconds = Math.floor(audio.currentTime % 60);
    timeDisplay.innerText = `${minutes}:${seconds.toString().padStart(2, '0')}`;
});

// 5. Creativity: Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); // Stop page from scrolling
        if (audio.paused) {
            audio.play();
            statusMsg.innerText = "Playing";
        } else {
            audio.pause();
            statusMsg.innerText = "Paused";
        }
    }
});