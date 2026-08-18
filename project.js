
let modernSongs = [];
let oldSongs = [];
let englishSongs = [];
let currentAudio = new Audio();
let currentSongIndex = null;
let currentSongList = null;

// DOM elements
const playBtn = document.querySelector("#play");
const seekBar = document.querySelector(".seek input");
const timer = document.querySelector(".timer");
const timer2 = document.querySelector(".timer2");
const backward = document.querySelector("#backward");

// Format time to MM:SS
function formatTime(sec) {
    let minutes = Math.floor(sec / 60);
    let seconds = Math.floor(sec % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Load songs from /musics/
async function getsongs() {
    let a = await fetch("http://127.0.0.1:3006/musics/");
    let response = await a.text();
    let tempDiv = document.createElement("div");
    tempDiv.innerHTML = response;
    let as = tempDiv.getElementsByTagName("a");

    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href);
        }
    }
    return songs;
}

// Load songs from /90s/
async function getsongs1() {
    let a = await fetch("http://127.0.0.1:3006/90s/");
    let response = await a.text();
    let tempDiv = document.createElement("div");
    tempDiv.innerHTML = response;
    let as = tempDiv.getElementsByTagName("a");

    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href);
        }
    }
    return songs;
}
// load songs from english Songs
async function getsongs2() {
    let a = await fetch("http://127.0.0.1:3006/English%20songs/");
    let response = await a.text();
    let tempDiv = document.createElement("div");
    tempDiv.innerHTML = response;
    let as = tempDiv.getElementsByTagName("a");

    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href);
        }
    }
    return songs;
}

// Setup audio events
function setupAudioEvents() {
   // Reset time
   backward.addEventListener("click", () => {
        if (!currentAudio.paused) currentAudio.currentTime = 0;
    });

    playBtn.addEventListener("click", () => {
        if (!currentAudio.src) return;
        if (currentAudio.paused) {
            currentAudio.play();
        } else {
            currentAudio.pause();
        }
    });

    currentAudio.addEventListener("loadedmetadata", () => {
        seekBar.max = Math.floor(currentAudio.duration);
        timer2.textContent = formatTime(currentAudio.duration);
    });

    currentAudio.addEventListener("timeupdate", () => {
        seekBar.value = Math.floor(currentAudio.currentTime);
        timer.textContent = formatTime(currentAudio.currentTime);
    });

    seekBar.addEventListener("input", () => {
        currentAudio.currentTime = seekBar.value;
    });
}





// Play selected song from list
function playSong(songList, index) {
    if (currentSongList === songList && currentSongIndex === index) {
        if (currentAudio.paused) currentAudio.play();
        return;
    }

    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio.src = songList[index];
    currentSongIndex = index;
    currentSongList = songList;
    currentAudio.play();
}

// Setup cards for modern songs
async function setupSongCards() {
    modernSongs = await getsongs();

    const card1 = document.querySelector("#afsos");
    const card2 = document.querySelector("#finding-her");
    const card3 = document.querySelector("#ishq-hai");
    const card4 = document.querySelector("#tum-mere-ho");
    const card5 = document.querySelector("#paro");
    const card6 = document.querySelector("#softly");
    const card7 = document.querySelector("#sahiba");
    const card8 = document.querySelector("#samjho-na");

    card1.addEventListener("dblclick", () => playSong(modernSongs, 0));
    card2.addEventListener("dblclick", () => playSong(modernSongs, 1));
    card3.addEventListener("dblclick", () => playSong(modernSongs, 2));
    card4.addEventListener("dblclick", () => playSong(modernSongs, 3));
    card5.addEventListener("dblclick", () => playSong(modernSongs, 4));
    card6.addEventListener("dblclick", () => playSong(modernSongs, 7));
    card7.addEventListener("dblclick", () => playSong(modernSongs, 5));
    card8.addEventListener("dblclick", () => playSong(modernSongs, 6));
}

// Setup cards for 90s songs
async function setupSongCards1() {
    oldSongs = await getsongs1();

    const card11 = document.querySelector("#kuch-kuch");
    const card21 = document.querySelector("#baazigar");
    const card31 = document.querySelector("#chand-chupa");
    const card41 = document.querySelector("#tip-tip");
    const card51 = document.querySelector("#tujhe-dekha-to");
    const card61 = document.querySelector("#chura-ke-dil");
    const card71 = document.querySelector("#dil-to-pagal");
    const card81 = document.querySelector("#phela-nasha");

    card11.addEventListener("dblclick", () => playSong(oldSongs, 4));
    card21.addEventListener("dblclick", () => playSong(oldSongs, 0));
    card31.addEventListener("dblclick", () => playSong(oldSongs, 1));
    card41.addEventListener("dblclick", () => playSong(oldSongs, 6));
    card51.addEventListener("dblclick", () => playSong(oldSongs, 7));
    card61.addEventListener("dblclick", () => playSong(oldSongs, 2));
    card71.addEventListener("dblclick", () => playSong(oldSongs, 3));
    card81.addEventListener("dblclick", () => playSong(oldSongs, 5));
}
// for English songs
async function setupSongCards2() {
    englishSongs = await getsongs2();

    const card12 = document.querySelector("#starboy");
    const card22 = document.querySelector("#middle-of-night")
    const card32 = document.querySelector("#blinding-lights");
    const card42 = document.querySelector("#heat-waves");
    const card52 = document.querySelector("#levitating");
    const card62 = document.querySelector("#call-me");
    const card72 = document.querySelector("#shap-of-you");
    const card82 = document.querySelector("#go-down-deh");

    card12.addEventListener("dblclick", () => playSong(englishSongs, 7));
    card22.addEventListener("dblclick", () => playSong(englishSongs, 5));
    card32.addEventListener("dblclick", () => playSong(englishSongs, 0));
    card42.addEventListener("dblclick", () => playSong(englishSongs, 3));
    card52.addEventListener("dblclick", () => playSong(englishSongs, 4));
    card62.addEventListener("dblclick", () => playSong(englishSongs, 1));
    card72.addEventListener("dblclick", () => playSong(englishSongs, 6));
    card82.addEventListener("dblclick", () => playSong(englishSongs, 2));
}

// Initialize player
(async function initPlayer() {
    await setupSongCards();
    await setupSongCards1();
    await setupSongCards2();
    setupAudioEvents();
})();
