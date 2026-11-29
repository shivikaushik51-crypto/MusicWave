// ---------- Song data (only for the player display) ----------
const songs = [
  { title: "Starlight Drive",   artist: "Aria Nova",  img: "https://picsum.photos/seed/song1/80", seconds: 225 },
  { title: "Late Night Coffee", artist: "Lofi Lane",  img: "https://picsum.photos/seed/song2/80", seconds: 178 },
  { title: "Voltage",           artist: "DJ Kairo",   img: "https://picsum.photos/seed/song3/80", seconds: 200 },
  { title: "Drifting Waves",    artist: "Sea & Sky",  img: "https://picsum.photos/seed/song4/80", seconds: 245 },
  { title: "Sunset Boulevard",  artist: "Mira Skye",  img: "https://picsum.photos/seed/song5/80", seconds: 213 }
];

let current = 0;        // index of the current song
let isPlaying = false;  // play/pause state
let timer = null;       // moves the progress bar

// ---------- Get page elements ----------
const navLinks   = document.querySelectorAll(".nav-link");
const chips      = document.querySelectorAll(".chip");
const albumCards = document.querySelectorAll(".album-card");
const songItems  = document.querySelectorAll(".song");
const searchBox  = document.getElementById("searchInput");

const playBtn    = document.getElementById("playBtn");
const prevBtn    = document.getElementById("prevBtn");
const nextBtn    = document.getElementById("nextBtn");
const progress   = document.getElementById("progress");
const currentEl  = document.getElementById("currentTime");
const totalEl    = document.getElementById("totalTime");
const playerImg  = document.getElementById("playerImg");
const playerTitle  = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");

// ---------- 1. Sidebar: active link ----------
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.forEach(function (l) { l.classList.remove("active"); });
    link.classList.add("active");
  });
});

// ---------- 2. Category chips + search (shows/hides albums) ----------
let selectedGenre = "All";

function filterAlbums() {
  const text = searchBox.value.toLowerCase();
  albumCards.forEach(function (card) {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const genre = card.dataset.genre;
    const genreOk = selectedGenre === "All" || genre === selectedGenre;
    const textOk = name.includes(text) || genre.toLowerCase().includes(text);
    card.style.display = genreOk && textOk ? "block" : "none";
  });
  songItems.forEach(function (song) {
    const info = song.querySelector(".song-info").textContent.toLowerCase();
    song.style.display = info.includes(text) ? "flex" : "none";
  });
}

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (c) { c.classList.remove("active"); });
    chip.classList.add("active");
    selectedGenre = chip.textContent;
    filterAlbums();
  });
});

searchBox.addEventListener("input", filterAlbums);

// ---------- 3. Player ----------
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" : "") + s;
}

function loadSong(index) {
  current = index;
  const song = songs[current];
  playerImg.src = song.img;
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  totalEl.textContent = formatTime(song.seconds);
  progress.max = song.seconds;
  progress.value = 0;
  currentEl.textContent = "0:00";
  songItems.forEach(function (item, i) {
    item.classList.toggle("playing", i === current);
  });
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(function () {
    progress.value = Number(progress.value) + 1;
    currentEl.textContent = formatTime(progress.value);
    if (Number(progress.value) >= songs[current].seconds) {
      nextSong();
    }
  }, 1000);
}

function setPlaying(state) {
  isPlaying = state;
  playBtn.textContent = isPlaying ? "⏸" : "▶";
  if (isPlaying) { startTimer(); } else { clearInterval(timer); }
}

function nextSong() {
  loadSong((current + 1) % songs.length);
  if (isPlaying) startTimer();
}

function prevSong() {
  loadSong((current - 1 + songs.length) % songs.length);
  if (isPlaying) startTimer();
}

playBtn.addEventListener("click", function () { setPlaying(!isPlaying); });
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Dragging the seek bar
progress.addEventListener("input", function () {
  currentEl.textContent = formatTime(progress.value);
});

// Click a trending song to show it in the player
songItems.forEach(function (item) {
  item.addEventListener("click", function () {
    loadSong(Number(item.dataset.index));
    setPlaying(true);
  });
});

// "Play Featured" button on the banner
document.getElementById("heroPlay").addEventListener("click", function () {
  loadSong(0);
  setPlaying(true);
});

// Start with the first song loaded
loadSong(0);
