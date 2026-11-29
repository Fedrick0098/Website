function bindIcon(id, action) {
    const icon = document.getElementById(id);
    icon.addEventListener("click", action);
    icon.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            action();
        }
    });
}

const tracks = [
    { title: "Olitemba", artist: "Linah", album: "", cover: "asset/linah.jpg", liked: false },
    { title: "Eneka", artist: "Diamond Platnumz", album: "", cover: "", liked: false }
];
const defaultCover = "asset/default-cover.svg";
const audioPlayer = document.getElementById("audio-player");
const seekBar = document.getElementById("seek-bar");
let currentTrackIndex = 0;

document.getElementById("search");

document.getElementById("house");

document.getElementById("library-big");

function likedSong(){
    const like_song = document.getElementById("like-button-icon");
    like_song.dataset.originalSrc = like_song.getAttribute("src");

    bindIcon("like-button-icon", () => {
        tracks[currentTrackIndex].liked = !tracks[currentTrackIndex].liked;
        updateLikeButton();
    });
}
likedSong();

function updateLikeButton() {
    const likeSong = document.getElementById("like-button-icon");
    const isLiked = tracks[currentTrackIndex].liked;
    const likedTracks = tracks
        .filter((track) => track.liked)
        .map((track) => track.title + " — " + track.artist);

    likeSong.src = isLiked ? "asset/heart-filled.svg" : likeSong.dataset.originalSrc;
    likeSong.style.filter = isLiked ? "none" : "";
    likeSong.setAttribute("aria-pressed", isLiked);
    likeSong.setAttribute("aria-label", isLiked ? "Unlike song" : "Like song");
    document.getElementById("liked-song-list").textContent =
        likedTracks.length ? likedTracks.join(", ") : "No liked songs yet.";
}

document.getElementById("user-icon");

document.getElementById("musicbar");

document.getElementById("album-art");

document.getElementById("ellipsis-icon");

document.getElementById("track-title");


function audioline(isPlaying) {
    const line = document.getElementById("audio-lines-icon");
    line.classList.toggle("audio-lines-rippling", isPlaying);
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = String(Math.floor(seconds % 60)).padStart(2, "0");
    return minutes + ":" + remainingSeconds;
}

function updatePlaybackTime() {
    const duration = audioPlayer.duration;
    document.getElementById("elapsed-time").textContent = formatTime(audioPlayer.currentTime);
    document.getElementById("duration-time").textContent = formatTime(duration);

    if (Number.isFinite(duration) && duration > 0) {
        seekBar.value = Math.round((audioPlayer.currentTime / duration) * 100);
    }
}

function updatePlaybackUI() {
    const isPlaying = !audioPlayer.paused && !audioPlayer.ended;
    const playIcon = document.getElementById("play-icon");

    playIcon.src = isPlaying ? "asset/pause.svg" : "asset/play.svg";
    playIcon.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
    audioline(isPlaying);
    if (isPlaying) {
        document.getElementById("player-status").textContent = "";
    }
}

function playCurrentAudio() {
    if (!audioPlayer.getAttribute("src")) {
        document.getElementById("player-status").textContent = "Choose a local song to play.";
        return;
    }

    audioPlayer.play().catch((error) => {
        document.getElementById("player-status").textContent = "This audio file could not be played.";
        console.error("Audio playback failed:", error);
    });
}

function Play_Icon() {
    bindIcon("play-icon", () => {
        if (audioPlayer.paused) {
            playCurrentAudio();
        } else {
            audioPlayer.pause();
        }
    });
}

Play_Icon();
audioPlayer.addEventListener("play", updatePlaybackUI);
audioPlayer.addEventListener("pause", updatePlaybackUI);
audioPlayer.addEventListener("timeupdate", updatePlaybackTime);
audioPlayer.addEventListener("loadedmetadata", updatePlaybackTime);
audioPlayer.addEventListener("error", () => {
    document.getElementById("player-status").textContent = "This audio file could not be loaded.";
});

const volumeControl = document.getElementById("volume-control");
const muteButton = document.getElementById("mute-button");

function updateMuteButton() {
    muteButton.textContent = audioPlayer.muted ? "Unmute" : "Mute";
    muteButton.setAttribute("aria-pressed", audioPlayer.muted);
}

volumeControl.addEventListener("input", () => {
    audioPlayer.volume = Number(volumeControl.value);
    if (audioPlayer.volume > 0) {
        audioPlayer.muted = false;
    }
    document.getElementById("volume-level").textContent =
        Math.round(audioPlayer.volume * 100) + "%";
    updateMuteButton();
});

muteButton.addEventListener("click", () => {
    audioPlayer.muted = !audioPlayer.muted;
    updateMuteButton();
});

document.getElementById("playback-rate").addEventListener("change", (event) => {
    audioPlayer.playbackRate = Number(event.target.value);
});

document.getElementById("eq-preset").addEventListener("change", (event) => {
    const bass = document.getElementById("eq-bass");
    const mid = document.getElementById("eq-mid");
    const treble = document.getElementById("eq-treble");

    bass.value = event.target.value === "bass" ? 8 : 0;
    mid.value = event.target.value === "flat" ? 0 : 2;
    treble.value = event.target.value === "treble" ? 8 : 0;
});

document.getElementById("mix-balance").addEventListener("input", (event) => {
    const balance = Number(event.target.value);
    document.getElementById("mix-balance-value").textContent =
        balance < 0 ? "Left " + Math.abs(balance) + "%" :
        balance > 0 ? "Right " + balance + "%" : "Center";
});

document.getElementById("visualization-toggle").addEventListener("change", (event) => {
    document.getElementById("visualizer-preview").hidden = !event.target.checked;
});

function toggleControl(id) {
    const control = document.getElementById(id);
    const isActive = control.classList.toggle("control-active");
    control.setAttribute("aria-pressed", isActive);
    return isActive;
}

let isShuffleEnabled = false;
bindIcon("shuffle-icon", () => {
    isShuffleEnabled = toggleControl("shuffle-icon");
});
let isRepeatEnabled = false;
bindIcon("repeat-icon", () => {
    isRepeatEnabled = toggleControl("repeat-icon");
});

function setAlbumCover(track) {
    const albumArt = document.getElementById("album-art");
    albumArt.onerror = () => {
        albumArt.onerror = null;
        albumArt.src = defaultCover;
        albumArt.alt = "Default album cover for " + track.title;
    };
    albumArt.src = track.cover || defaultCover;
    albumArt.alt = track.cover
        ? "Album cover for " + track.title
        : "Default album cover for " + track.title;
}

function setAlbumSource(track) {
    const source = document.getElementById("album-source");
    source.textContent = track.album
        ? "Playing from the album " + track.album
        : track.fromDevice
            ? "Playing from your device"
            : "Album information unavailable";
}

setAlbumCover(tracks[currentTrackIndex]);
setAlbumSource(tracks[currentTrackIndex]);

function selectTrack(index, autoplay) {
    currentTrackIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentTrackIndex];

    audioPlayer.pause();
    audioPlayer.removeAttribute("src");
    if (track.audioUrl) {
        audioPlayer.src = track.audioUrl;
    }
    audioPlayer.load();

    setAlbumCover(track);
    setAlbumSource(track);
    document.getElementById("track-title").textContent = track.title;
    document.getElementById("artist-name").textContent = track.artist;
    document.getElementById("library-content").textContent = tracks
        .map((item) => item.title + " — " + item.artist)
        .join(", ");
    seekBar.value = 0;
    document.getElementById("elapsed-time").textContent = "0:00";
    document.getElementById("duration-time").textContent = "0:00";
    document.getElementById("queue-status").textContent = "";
    document.getElementById("player-status").textContent = track.audioUrl
        ? "Ready to play."
        : "Choose a local song to play.";
    updateLikeButton();

    if (autoplay && track.audioUrl) {
        playCurrentAudio();
    }
}

function skipTrack(direction, autoplay) {
    let nextIndex = currentTrackIndex + direction;
    if (isShuffleEnabled && direction > 0 && tracks.length > 1) {
        const offset = 1 + Math.floor(Math.random() * (tracks.length - 1));
        nextIndex = currentTrackIndex + offset;
    }

    selectTrack(nextIndex, autoplay);
}

bindIcon("skip-back-icon", () => skipTrack(-1, !audioPlayer.paused));
bindIcon("skip-forward-icon", () => skipTrack(1, !audioPlayer.paused));

seekBar.addEventListener("input", () => {
    if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
        audioPlayer.currentTime = (Number(seekBar.value) / 100) * audioPlayer.duration;
    }
});

audioPlayer.addEventListener("ended", () => {
    if (isRepeatEnabled) {
        audioPlayer.currentTime = 0;
        playCurrentAudio();
    } else if (isShuffleEnabled || currentTrackIndex < tracks.length - 1) {
        skipTrack(1, true);
    } else {
        document.getElementById("player-status").textContent = "Playlist finished.";
    }
    updatePlaybackUI();
});

const localAudioUrls = [];

document.getElementById("local-audio-upload").addEventListener("change", (event) => {
    const files = Array.from(event.target.files || []);
    const audioFiles = files.filter((file) =>
        file.type.startsWith("audio/") || /\.(mp3|m4a|wav|ogg|flac|aac)$/i.test(file.name)
    );

    if (!audioFiles.length) {
        document.getElementById("upload-status").textContent = "Choose one or more audio files.";
        event.target.value = "";
        return;
    }

    audioPlayer.pause();
    audioPlayer.removeAttribute("src");
    audioPlayer.load();
    localAudioUrls.forEach((url) => URL.revokeObjectURL(url));
    localAudioUrls.length = 0;
    tracks.splice(0, tracks.length);

    audioFiles.forEach((file) => {
        const audioUrl = URL.createObjectURL(file);
        localAudioUrls.push(audioUrl);
        tracks.push({
            title: file.name.replace(/\.[^.]+$/, ""),
            artist: "Local file",
            album: "",
            cover: "",
            audioUrl,
            fromDevice: true,
            liked: false
        });
    });

    isShuffleEnabled = false;
    document.getElementById("shuffle-icon").classList.remove("control-active");
    document.getElementById("shuffle-icon").setAttribute("aria-pressed", "false");
    document.getElementById("upload-status").textContent =
        audioFiles.length + " song(s) ready for this session only.";
    document.getElementById("nav-toggle").checked = false;
    event.target.value = "";
    selectTrack(0, false);
});

window.addEventListener("beforeunload", () => {
    localAudioUrls.forEach((url) => URL.revokeObjectURL(url));
});

function closeMenus() {
    document.querySelectorAll(".popup-menu").forEach((menu) => {
        menu.hidden = true;
    });
}

function toggleMenu(id) {
    const menu = document.getElementById(id);
    const shouldOpen = menu.hidden;
    closeMenus();
    menu.hidden = !shouldOpen;
}

bindIcon("house", () => {
    closeMenus();
    document.getElementById("nav-toggle").checked = false;
});

bindIcon("search", () => {
    const menu = document.getElementById("search-menu");
    const shouldFocusSearch = menu.hidden;
    toggleMenu("search-menu");
    document.getElementById("nav-toggle").checked = false;
    if (shouldFocusSearch) {
        document.getElementById("track-search").focus();
    }
});

bindIcon("library-big", () => {
    toggleMenu("library-menu");
    document.getElementById("nav-toggle").checked = false;
});

bindIcon("liked-songs-icon", () => {
    toggleMenu("liked-menu");
    document.getElementById("nav-toggle").checked = false;
});

bindIcon("user-icon", () => toggleMenu("profile-menu"));
bindIcon("ellipsis-icon", () => toggleMenu("track-menu"));

document.getElementById("track-search").addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    const result = document.getElementById("search-result");

    if (!query) {
        result.textContent = "Search the current playlist.";
    } else {
        const matches = tracks.filter((track) =>
            (track.title + " " + track.artist).toLowerCase().includes(query)
        );
        result.textContent = matches.length
            ? matches.map((track) => track.title + " — " + track.artist).join(", ")
            : "No songs found.";
    }
});

document.getElementById("queue-action").addEventListener("click", () => {
    document.getElementById("queue-status").textContent =
        tracks[currentTrackIndex].title + " added to queue.";
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".popup-menu") && !event.target.matches('img[role="button"]')) {
        closeMenus();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenus();
    }
});


document.getElementById("repeat-icon");

document.getElementById("track-title");

document.getElementById("ellipsis-icon");

document.getElementById(" play");

document.getElementById("seek-bar");

document.getElementById("shuffle-icon");

document.getElementById("skip-forward-icon");


document.getElementById("skip-back-icon");
