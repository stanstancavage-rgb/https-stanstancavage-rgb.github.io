// Create an audio object
const audio = new Audio(
  "https://github.com/stanstancavage-rgb/https-stanstancavage-rgb.github.io/music/all-summer-long.mp3",
);

// Function to play audio
function playAudio() {
  audio.play();
}

// Function to pause audio
function pauseAudio() {
  audio.pause();
}

// Function to stop audio
function stopAudio() {
  audio.pause();
  audio.currentTime = 0; // Reset to start
}

// Add event listeners to buttons
document.getElementById("playBtn").addEventListener("click", playAudio);
document.getElementById("pauseBtn").addEventListener("click", pauseAudio);
document.getElementById("stopBtn").addEventListener("click", stopAudio);
