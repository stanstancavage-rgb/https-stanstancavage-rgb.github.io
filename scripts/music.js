// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  // Create an audio object
  const audio = new Audio(
    "https://stanstancavage-rgb.github.io/https-stanstancavage-rgb.github.io/music/all-summer-long.mp3",
  );
  audio.addEventListener("canplaythrough", (event) => {
    // Function to play audio
    function playAudio() {
      /* the audio is now playable; play it if permissions allow */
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

    var slider = document.getElementById("myRange");

    // Update the current slider value (each time you drag the slider handle)
    slider.oninput = function () {};

    // Add event listeners to buttons
    document.getElementById("playBtn").addEventListener("click", playAudio);
    document.getElementById("pauseBtn").addEventListener("click", pauseAudio);
    document.getElementById("stopBtn").addEventListener("click", stopAudio);
  });
});
