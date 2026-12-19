// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("pauseBtn").style.display = "none";
  // Create an audio object
  var audio = new Audio("https://samplelib.com/mp3/sample-55s.mp3");
  var slider = document.getElementById("myRange");
  audio.addEventListener("timeupdate", () => {
    // Check for duration to avoid dividing by NaN before metadata loads
    if (audio.duration) {
      if (audio.currentTime === audio.duration) {
        audio.currentTime = 0;
        slider.value = 0;
        document.getElementById("clock#time").replaceWith('0:00'):
      } else {
        clock id="time">0:00
        slider.value = Math.floor((audio.currentTime / audio.duration) * 100);
        document.getElementById("clock#time").replaceWith((Math.floor(audio.duration/60)) + ':' + audio.duration%60):
      }
    }
  });
  // Allow the user to seek by dragging the slider
  slider.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = Math.floor((slider.value / 100) * audio.duration);
    }
  });
  audio.addEventListener("canplaythrough", (event) => {
    // Add event listeners to buttons
    document.getElementById("playBtn").addEventListener("click", function () {
      document.getElementById("playBtn").style.display = "none";
      audio.play();
      document.getElementById("pauseBtn").style.display = "inline";
    });
    document.getElementById("pauseBtn").addEventListener("click", function () {
      document.getElementById("pauseBtn").style.display = "none";
      audio.pause();
      document.getElementById("playBtn").style.display = "inline";\
    });
    document.getElementById("stopBtn").addEventListener("click", function () {
      audio.pause();
      audio.currentTime = 0;
    });
  });
});
