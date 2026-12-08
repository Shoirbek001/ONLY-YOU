const Music = (() => {
    const audio = document.getElementById("backgroundMusic");
    const tugma = document.getElementById("musicToggle");
    const belgi = document.getElementById("musicIcon");
    const yozuv = document.getElementById("musicLabel");

    const ijroTugma = document.getElementById("songPlayButton");
    const ovoz = document.getElementById("volumeControl");
    const jarayon = document.getElementById("songProgress");
    const hozirgiVaqt = document.getElementById("songCurrent");
    const davomiylik = document.getElementById("songDuration");

    if (!audio) return {};

    audio.volume = 0.7;

    function vaqtniYozish(soniya) {
        if (!Number.isFinite(soniya)) return "0:00";

        const daqiqa = Math.floor(soniya / 60);
        const son = Math.floor(soniya % 60);

        return `${daqiqa}:${String(son).padStart(2, "0")}`;
    }

    async function play() {
        try {
            await audio.play();
            yangilash();
        } catch (xato) {
            console.warn("Musiqani ijro qilib bo‘lmadi:", xato);
        }
    }

    function pause() {
        audio.pause();
        yangilash();
    }

    function toggle() {
        if (audio.paused) {
            play();
        } else {
            pause();
        }
    }

    function yangilash() {
        const ijroda = !audio.paused;

        if (belgi) belgi.textContent = ijroda ? "♫" : "♪";
        if (yozuv) yozuv.textContent = ijroda ? "Musiqani to‘xtatish" : "Musiqani yoqish";
        if (ijroTugma) ijroTugma.textContent = ijroda ? "Ⅱ" : "▶";
    }

    tugma?.addEventListener("click", toggle);
    ijroTugma?.addEventListener("click", toggle);

    ovoz?.addEventListener("input", () => {
        audio.volume = Number(ovoz.value);
    });

    audio.addEventListener("timeupdate", () => {
        const foiz = audio.duration
            ? (audio.currentTime / audio.duration) * 100
            : 0;

        if (jarayon) jarayon.style.width = `${foiz}%`;
        if (hozirgiVaqt) hozirgiVaqt.textContent = vaqtniYozish(audio.currentTime);
    });

    audio.addEventListener("loadedmetadata", () => {
        if (davomiylik) davomiylik.textContent = vaqtniYozish(audio.duration);
    });

    audio.addEventListener("play", yangilash);
    audio.addEventListener("pause", yangilash);

    return {
        play,
        pause,
        toggle,
        audio
    };
})();