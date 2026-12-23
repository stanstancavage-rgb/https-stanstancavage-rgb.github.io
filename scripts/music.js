// Add Event Listener to document
document.addEventListener("DOMContentLoaded", function () {
  // Hide pause button
  document.getElementById("pauseBtn").style.display = "none";
  // Create an audio object
  let audio = new Audio();
  const select = document.querySelector("#track");
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList" && select.options.length > 0) {
        audio = new Audio(select.options[select.selectedIndex].value);
        observer.disconnect();
      }
    }
  });
  observer.observe(select, { childList: true });
  audio.addEventListener("timeupdate", () => {
    // Check for duration to avoid dividing by NaN before metadata loads
    if (audio.duration) {
      if (audio.currentTime === audio.duration) {
        audio.currentTime = 0;
        document.getElementById("myRange").value = 0;
        document.getElementById("pauseBtn").style.display = "none";
        document.getElementById("time").textContent = "0:00";
        document.getElementById("playBtn").style.display = "inline";
      } else {
        document.getElementById("myRange").value = Math.floor(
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
  document.getElementById("myRange").addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = Math.floor(
        (document.getElementById("myRange").value / 100) * audio.duration,
      );
    }
  });
  document.getElementById("track").addEventListener("input", () => {
    audio.currentTime = 0;
    document.getElementById("pauseBtn").style.display = "none";
    audio.pause();
    document.getElementById("myRange").value = 0;
    document.getElementById("playBtn").style.display = "inline";
    document.getElementById("time").textContent = "0:00";
    audio = new Audio(document.getElementById("track").value);
    audio.addEventListener("timeupdate", () => {
      // Check for duration to avoid dividing by NaN before metadata loads
      if (audio.duration) {
        if (audio.currentTime === audio.duration) {
          audio.currentTime = 0;
          document.getElementById("myRange").value = 0;
          document.getElementById("pauseBtn").style.display = "none";
          document.getElementById("time").textContent = "0:00";
          document.getElementById("playBtn").style.display = "inline";
        } else {
          document.getElementById("myRange").value = Math.floor(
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
    document.getElementById("myRange").addEventListener("input", () => {
      if (audio.duration) {
        audio.currentTime = Math.floor(
          (document.getElementById("myRange").value / 100) * audio.duration,
        );
      }
    });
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
      document.getElementById("playBtn").style.display = "inline";
    });
    document.getElementById("stopBtn").addEventListener("click", function () {
      audio.currentTime = 0;
      document.getElementById("pauseBtn").style.display = "none";
      audio.pause();
      document.getElementById("playBtn").style.display = "inline";
    });
  });
});
