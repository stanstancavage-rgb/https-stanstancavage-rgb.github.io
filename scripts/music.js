// Create an audio object
let audio = new Audio();
// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  // Hide pause button
  document.getElementById("pauseBtn").style.display = "none";
  const select = document.getElementById("track");
  const slider = document.getElementById("myRange");
  const pauseBtn = document.getElementById("pauseBtn");
  const clock = document.getElementById("time");
  const playBtn = document.getElementById("playBtn");
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList" && select.options.length > 0) {
        audio = new Audio(select.options[select.selectedIndex].value);
      }
      observer.disconnect();
    }
  });
  observer.observe(select, {
    childList: true,
  });
  audio.addEventListener('timeupdate', (event) => {
    // Check for duration to avoid dividing by NaN before metadata loads
    if (audio.duration) {
      if (audio.currentTime === audio.duration) {
        audio.currentTime = 0;
        slider.value = 0;
        pauseBtn.style.display = "none";
        document.getElementById("time").textContent = "0:00";
        document.getElementById("playBtn").style.display = "inline";
      } else {
        slider.value = Math.floor(
          (audio.currentTime / audio.duration) * 100,
        );
        document.getElementById("time").textContent =
          Math.floor(audio.currentTime / 60) +
          ":" +
          String(Math.round(audio.currentTime % 60)).padStart(2, "0");
      }
    }
  });
  // Allow the user to seek by dragging the slider
  slider.addEventListener('input', (event) => {
    if (audio.duration) {
      audio.currentTime = Math.floor(
        (slider.value / 100) * audio.duration,
      );
    }
  });
  select.addEventListener('change', (event) => {
    audio.currentTime = 0;
    pauseBtn.style.display = "none";
    audio.pause();
    slider.value = 0;
    playBtn.style.display = "inline";
    clock.textContent = "0:00";
    audio = new Audio(document.getElementById("track").value);
    audio.addEventListener("timeupdate", () => {
      // Check for duration to avoid dividing by NaN before metadata loads
      if (audio.duration) {
        if (audio.currentTime === audio.duration) {
          audio.currentTime = 0;
          slider.value = 0;
          pauseBtn.style.display = "none";
          clock.textContent = "0:00";
          playBtn.style.display = "inline";
        } else {
          slider.value = Math.floor(
            (audio.currentTime / audio.duration) * 100,
          );
          clock.textContent =
            Math.floor(audio.currentTime / 60) +
            ":" +
            String(Math.round(audio.currentTime % 60)).padStart(2, "0");
        }
      }
    });
  });
  audio.addEventListener('canplaythrough', (event) => {
    // Add event listeners to buttons
    playBtn.addEventListener("click", function () {
      playBtn.style.display = "none";
      audio.play();
      pauseBtn.style.display = "inline";
    });
    pauseBtn.addEventListener("click", function () {
      pauseBtn.style.display = "none";
      audio.pause();
      playBtn.style.display = "inline";
    });
    stopBtn.addEventListener("click", function () {
      audio.currentTime = 0;
      pauseBtn.style.display = "none";
      audio.pause();
      playBtn.style.display = "inline";
    });
  });
});
