 

const songs = [
  {
    name: "song1",
        title: "Kesariya",
        src: "Music/singing1.mp3"
    },
    {
        name: "song2",
        title: "Maan Meri Jaan",
        src: "Music/singing2.mp3"
    },
    {
        name: "song3",
        title: "Pasoori",
        src: "Music/singing3.mp3"
    },
    {
        name: "song4",
        title: "Ranjha",
        src: "Music/singing4.mp3"
    },
    {
    name: "song5",
    title: "Tere Hawaale",
    src: "Music/singing5.mp3"
    },

];

const audio = new Audio();
let currentSongIndex = 0;
let isShuffle = false;


const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("previous");
const shuffleBtn = document.getElementById("shuffle");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const titleEl = document.getElementById("player-song-title");
const artistEl = document.getElementById("player-song-artist");
const playlistEl = document.getElementById("playlist-songs");


function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
}


function playSong() {
  audio.play();
}

function pauseSong() {
  audio.pause();
}


function nextSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
  }
  loadSong(currentSongIndex);
  playSong();
}


function prevSong() {
  currentSongIndex =
    (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
}


shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("playing"); // highlight button
});


function renderPlaylist() {
  playlistEl.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.classList.add("playlist-song");
    li.textContent = `${song.title} - ${song.artist}`;

    li.addEventListener("click", () => {
      currentSongIndex = index;
      loadSong(index);
      playSong();
    });

    playlistEl.appendChild(li);
  });
}


volume.addEventListener("input", () => {
  audio.volume = volume.value;
});


audio.addEventListener("timeupdate", () => {
  const progressPercent =
    (audio.currentTime / audio.duration) * 100;
  progress.value = progressPercent || 0;
});


progress.addEventListener("input", () => {
  const time =
    (progress.value / 100) * audio.duration;
  audio.currentTime = time;
});


playBtn.addEventListener("click", playSong);
pauseBtn.addEventListener("click", pauseSong);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);


audio.addEventListener("ended", nextSong);


loadSong(currentSongIndex);
renderPlaylist();