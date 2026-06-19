const videoInput = document.getElementById("videoInput");
const videoPlayer = document.getElementById("videoPlayer");

videoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const url = URL.createObjectURL(file);
        videoPlayer.src = url;
    }
});

function playVideo() {
    videoPlayer.play();
}

function pauseVideo() {
    videoPlayer.pause();
}