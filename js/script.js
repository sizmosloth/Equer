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

ifiles.addEventListener("change", () => {
  playlist = Array.from(ifiles.files);

  if (ifiles.files.length > 0) {
    land.hidden = true;
    apk.hidden = false;
    loadTrack(0);
    renderQueue();
  }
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
