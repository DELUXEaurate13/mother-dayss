
const audio = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");

const progressBar = document.getElementById("progressBar");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

// FORMAT WAKTU

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// PLAY / PAUSE

playButton.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
        } catch (error) {
            console.log("Audio gagal diputar:", error);
        }
    } else {
        audio.pause();
    }
});

// AUTOPLAY SAAT MASUK HALAMAN

async function autoPlayMusic() {
    try {
        await audio.play();
    } catch (error) {
        console.log("Autoplay diblokir browser. Tekan Play untuk memulai.");
    }
}

window.addEventListener("load", autoPlayMusic);

// UPDATE BUTTON

function updatePlayButton() {
    if (audio.paused) {
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "Play music");
    } else {
        playButton.textContent = "Ⅱ";
        playButton.setAttribute("aria-label", "Pause music");
    }
}

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);

// UPDATE DURASI

audio.addEventListener("loadedmetadata", () => {
    durationText.textContent = formatTime(audio.duration);
});

// UPDATE PROGRESS

audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    const progress = (audio.currentTime / audio.duration) * 100;

    progressBar.style.width = `${progress}%`;
    currentTimeText.textContent = formatTime(audio.currentTime);
});

// RESET SAAT SELESAI

audio.addEventListener("ended", () => {
    progressBar.style.width = "0%";
    currentTimeText.textContent = "0:00";
    updatePlayButton();
});

// KLIK PROGRESS BAR

document.querySelector(".progress-track").addEventListener("click", (event) => {
    if (!audio.duration) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - rect.left) / rect.width;

    audio.currentTime = position * audio.duration;
});
