const button = document.querySelector("#playButton");
const volumeSlider = document.querySelector("#vol");
const audioPlayer = document.querySelector("audio");
const fileInput = document.querySelector("#fileinput");

button.addEventListener("click", () => {
    if(audioPlayer.paused){
        audioPlayer.play();
        button.textContent = "Pause";
    }
    else{
        audioPlayer.pause();
        button.textContent = "Play";
    }
});

volumeSlider.addEventListener("input", () => {
    audioPlayer.volume = volumeSlider.value;
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if(file){
        audioPlayer.src = URL.createObjectURL(file);
    }
});