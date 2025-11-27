const songs = [
  { name: "song1.mp3", title: "Shape of You" },
  { name: "song2.mp3", title: "Perfect" },
  { name: "song3.mp3", title: "Photograph" }
];

let songIndex = 0;
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const songTitle = document.getElementById('song-title');
const progress = document.getElementById('progress');
const progressContainer = document.querySelector('.progress-container');

function loadSong(song) {
  songTitle.textContent = song.title;
  audio.src = `songs/${song.name}`;
}
loadSong(songs[songIndex]);

function playSong() {
  playBtn.innerHTML = "⏸️";
  audio.play();
}

function pauseSong() {
  playBtn.innerHTML = "▶️";
  audio.pause();
}

let isPlaying = false;
playBtn.addEventListener('click', () => {
  if (isPlaying) {
    pauseSong();
    isPlaying = false;
  } else {
    playSong();
    isPlaying = true;
  }
});

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  isPlaying = true;
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  isPlaying = true;
}

audio.addEventListener('timeupdate', updateProgress);
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
}

progressContainer.addEventListener('click', (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

audio.addEventListener('ended', nextSong);



// To Use:

// Add 3 songs (rename them properly):

// song1.mp3

// song2.mp3

// song3.mp3
// in /songs/ folder.