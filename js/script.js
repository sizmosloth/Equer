let playlist = [];
let curr = 0;

const ifiles = document.querySelector("#fileInput");
const land = document.querySelector("#landing");
const apk = document.querySelector("#app");
const aud = document.querySelector("#audioplayer");
const track = document.querySelector("#track");
const prev = document.querySelector("#prevbttn");
const next = document.querySelector("#nextbttn");
const play = document.querySelector("#playbttn");
const queue = document.querySelector("#queue");
const currtime = document.querySelector("#currtime");
const durtime = document.querySelector("#durtime");
const seekbar = document.querySelector("#seekbar");
const dropzone = document.querySelector("#dropzone");

function loadTrack(index) {
  curr = index;
  const Track = playlist[index];
  track.textContent = Track.name;
  aud.src = URL.createObjectURL(Track);
}
function playTrack(index) {
  loadTrack(index);
  aud.play();
  play.textContent = "Pause";
}

function renderQueue() {
  queue.innerHTML = "";

  for (let i = 0; i < playlist.length; i++) {
    const li = document.createElement("li");
    li.textContent = playlist[i].name;

    li.addEventListener("click", () => {
      playTrack(i);
    });

    queue.appendChild(li);
  }
}

function formatTime(seconds) {
  if (isNaN(seconds)) {
    return "0:00";
  }
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function handleFiles(files) {
  if (files.length > 0) {
    playlist = Array.from(files);
    land.hidden = true;
    apk.hidden = false;
    loadTrack(0);
    renderQueue();
  }
}

ifiles.addEventListener("change", () => {
  handleFiles(ifiles.files);
});

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("drag-active");
});

dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("drag-active");
});

dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  handleFiles(e.dataTransfer.files);
  dropzone.classList.remove("drag-active");
});

aud.addEventListener("ended", () => {
  let nextIndex = (curr + 1) % playlist.length;
  playTrack(nextIndex);
});

prev.addEventListener("click", () => {
  let prevIndex = (curr - 1 + playlist.length) % playlist.length;
  playTrack(prevIndex);
});

play.addEventListener("click", () => {
  if (aud.paused) {
    aud.play();
    play.textContent = "Pause";
  } else {
    aud.pause();
    play.textContent = "Play";
  }
});

next.addEventListener("click", () => {
  let next = (curr + 1) % playlist.length;
  playTrack(next);
});

aud.addEventListener("loadedmetadata", () => {
  seekbar.max = aud.duration;
  durtime.textContent = formatTime(aud.duration);
});

aud.addEventListener("timeupdate", () => {
  seekbar.value = aud.currentTime;
  currtime.textContent = formatTime(aud.currentTime);
});

seekbar.addEventListener("input", () => {
  aud.currentTime = seekbar.value;
});
