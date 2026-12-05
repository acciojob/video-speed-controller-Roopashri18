const video = document.querySelector(".viewer");
const toggle = document.querySelector(".toggle");
const rewind = document.querySelector(".rewind");
const skip = document.querySelector(".skip");
const volume = document.querySelector('[name="volume"]');
const playbackSpeed = document.querySelector('[name="playbackSpeed"]');
const progress = document.querySelector(".progress");
const progressFilled = document.querySelector(".progress__filled");

// Play and Pause
toggle.addEventListener("click", function() {
    if (video.paused) {
        video.play();
        toggle.textContent = "❚❚";
    } else {
        video.pause();
        toggle.textContent = "►";
    }
});

// Update Progress Bar
video.addEventListener("timeupdate", function() {
    const percentage = (video.currentTime / video.duration) * 100;
    progressFilled.style.width = percentage + "%";
});

// Volume Control
volume.addEventListener("input", function() {
    video.volume = volume.value;
});

// Playback Speed
playbackSpeed.addEventListener("input", function() {
    video.playbackRate = playbackSpeed.value;
});

// Rewind 10 Seconds
rewind.addEventListener("click", function() {
    video.currentTime -= 10;
});

// Skip Forward 25 Seconds
skip.addEventListener("click", function() {
    video.currentTime += 25;
});

// Click Progress Bar to Change Video Time
progress.addEventListener("click", function(e) {
    const position = e.offsetX / progress.offsetWidth;
    video.currentTime = position * video.duration;
});