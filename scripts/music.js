// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  // Create an audio object
  var audio = new Audio("https://samplelib.com/mp3/sample-55s.mp3");
  var slider = document.getElementById("myRange");
  audio.addEventListener("loadedmetadata", function () {
    slider.max = audio.duration;
  });
  audio.addEventListener("timeupdate", () => {
    // Check for duration to avoid dividing by NaN before metadata loads
    if (audio.duration) {
      slider.value = (audio.currentTime / audio.duration) * 100;
    }
  });
  // Allow the user to seek by dragging the slider
  slider.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (slider.value / 100) * audio.duration;
    }
  });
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
