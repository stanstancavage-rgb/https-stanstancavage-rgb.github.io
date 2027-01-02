// Create a single reusable audio object
const audio = new Audio();
document.addEventListener("DOMContentLoaded", function () {
  const select = document.getElementById("track");
  const slider = document.getElementById("myRange");
  const pauseBtn = document.getElementById("pauseBtn");
  const playBtn = document.getElementById("playBtn");
  const stopBtn = document.getElementById("stopBtn"); // Defined missing reference
  const clock = document.getElementById("time");
  // Hide pause button initially
  pauseBtn.style.display = "none";
  // Helper function to reset UI and audio state
  function resetPlayer() {
    audio.pause();
    audio.currentTime = 0;
    slider.value = 0;
    clock.textContent = "0:00";
    pauseBtn.style.display = "none";
    playBtn.style.display = "inline";
  }
  // Fetch XML Playlist
  jQuery.ajax({
    url: "https://stanstancavage-rgb.github.io/https-stanstancavage-rgb.github.io/music/playlist.xml",
    method: "GET",
    dataType: "xml",
    success: function (playlist) {
      const $select = jQuery(select); // Wrap in jQuery so .append() parses HTML strings
      jQuery(playlist)
        .find("track")
        .each(function (index) {
          const url = encodeURI(jQuery(this).find("url").text().trim());
          const artist = jQuery(this).find("artist").text().trim();
          const title = jQuery(this).find("title").text().trim();
          // Using index + 1 so the list starts at 1 instead of 0
          $select.append(
            `<option value="${url}">${index + 1}. ${artist} - ${title}</option>`,
          );
        });
      // Automatically load the first track from the XML once populated
      if (select.options.length > 0) {
        audio.src = select.value;
      }
    },
    error: function (xhr, status, error) {
      jQuery("div#musicPlayer").html("Error fetching playlist: " + error);
    },
  });
  // Attach Audio Event Listeners ONCE (reuse the same audio object)
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      slider.value = Math.floor((audio.currentTime / audio.duration) * 100);
      const mins = Math.floor(audio.currentTime / 60);
      const secs = String(Math.floor(audio.currentTime % 60)).padStart(2, "0");
      clock.textContent = `${mins}:${secs}`;
    }
  });
  // Use the built-in 'ended' event instead of checking currentTime === duration
  audio.addEventListener("ended", resetPlayer);
  // UI Control Listeners
  slider.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (slider.value / 100) * audio.duration;
    }
  });
  select.addEventListener("change", () => {
    resetPlayer();
    audio.src = select.value; // Swap the source instead of creating a new Audio()
  });
  playBtn.addEventListener("click", () => {
    if (audio.src) {
      audio.play();
      playBtn.style.display = "none";
      pauseBtn.style.display = "inline";
    }
  });
  pauseBtn.addEventListener("click", () => {
    audio.pause();
    pauseBtn.style.display = "none";
    playBtn.style.display = "inline";
  });
  stopBtn.addEventListener("click", resetPlayer);
});
