var app = angular.module("app", []);
app.controller("Tab1Controller", function ($scope) {
  $scope.audioProgress = 0;
  $scope.startX = 0;
  $scope.startValue = 0;
  $scope.progressbar = document.getElementById("progressBar");

  $scope.play = function () {
    const audio = document.getElementById("audio");
    if (audio.paused) {
      audio.play();
      $scope.playIcon = "pause";
      audio.addEventListener("timeupdate", () => {
        if (audio.duration <= 60) {
          $scope.audioProgress = Math.floor(
            (audio.currentTime / audio.duration) * 100,
          );
        } else {
          $scope.audioProgress = Math.floor(
            (audio.currentTime / audio.duration) * 100,
          );
        }
      });
      return;
    } else {
      audio.pause();
      $scope.playIcon = "play";
    }
  };

  $scope.onMouseDown = function (event) {
    $scope.startDrag(event.clientX);
  };

  $scope.onTouchStart = function (event) {
    $scope.startDrag(event.touches[0].clientX);
  };

  $scope.startDrag = function (startX) {
    // Get the initial mouse position and progress value
    $scope.startX = startX;
    $scope.startValue = parseInt($scope.audioProgress, 10);

    // Register drag events
    document.addEventListener("mousemove", $scope.drag);
    document.addEventListener("mouseup", $scope.dragEnd);
    document.addEventListener("touchmove", $scope.drag, {
      passive: false,
    });
    document.addEventListener("touchend", $scope.dragEnd, {
      passive: false,
    });
  };

  $scope.drag = function (event) {
    const audio = document.getElementById("audio");
    const circle = document.getElementById("progressBar");
    const rect = circle.getBoundingClientRect();
    const clientY =
      event instanceof MouseEvent ? event.clientY : event.touches[0].clientY;
    const clientX =
      event instanceof MouseEvent ? event.clientX : event.touches[0].clientX;
    const delta = clientX - $scope.startX;
    let newValue = $scope.startValue + delta / 10;
    newValue = Math.min(Math.max(newValue, 0), 100);
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const angleInRadians = Math.atan2(dy, dx);
    let angleInDegrees = angleInRadians * (180 / Math.PI + 90);
    if (angleInDegrees < 0) {
      angleInDegrees = 877.93 + angleInDegrees;
    }
    audio.currentTime = (angleInDegrees / 360) * audio.duration;
  };

  $scope.dragEnd = function () {
    // Unregister drag events
    document.removeEventListener("mousemove", $scope.drag);
    document.removeEventListener("mouseup", $scope.dragEnd);
    document.removeEventListener("touchmove", $scope.drag);
    document.removeEventListener("touchend", $scope.dragEnd);
  };
});
