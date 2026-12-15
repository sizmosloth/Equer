const ifiles = document.querySelector("#fileInput");
const land = document.querySelector("#landing");
const apk = document.querySelector("#app");
const aud = document.querySelector("#audioplayer");
const track = document.querySelector("#track");

const n = ifiles.files.length;
let playlist = [];
let curr = 0;

function playTrack(index) {
  curr = index;
  const Track = playlist[index];
  track.textContent = Track.name;
  aud.src = URL.createObjectURL(Track);
  aud.play();
}

ifiles.addEventListener("change", () => {
  playlist = Array.from(ifiles.files);

  if (ifiles.files.length > 0) {
    land.hidden = true;
    apk.hidden = false;
    playTrack(0);
  }
});

aud.addEventListener("ended", () => {
  let nextIndex = (curr + 1) % playlist.length;
  playTrack(nextIndex);
});
