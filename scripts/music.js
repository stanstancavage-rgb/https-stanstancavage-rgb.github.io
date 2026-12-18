// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  // Create an audio object
  var audio = new Audio(
    "https://stanstancavage-rgb.github.io/https-stanstancavage-rgb.github.io/music/baby-its-cold-outside.mp3",
  );
  var slider = document.getElementById("myRange");
  audio.addEventListener("loadedmetadata", function () {
    slider.max = audio.duration;
  });
  // Update the current slider value (each time you drag the slider)
  slider.oninput = function () {
    audio.currentTime;
  };
  audio.addEventListener("canplaythrough", (event) => {
    // Add event listeners to buttons
    document.getElementById("playBtn").addEventListener("click", function () {
      audio.play();
    });
    document.getElementById("pauseBtn").addEventListener("click", function () {
      audio.pause();
    });
    document.getElementById("stopBtn").addEventListener("click", function () {
      audio.pause();
      audio.currentTime = 0;
    });
  });
});
