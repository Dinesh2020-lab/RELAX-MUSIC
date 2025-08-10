const songs = [
  {
    title: "Rowdy Baby",
    artist: "Dhanush, Dhee",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/7/7e/Rowdy_Baby_Song_Poster.jpg"
  },
  {
    title: "Butta Bomma",
    artist: "Armaan Malik",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/5/57/Butta_Bomma_Poster.jpg"
  },
  {
    title: "Vaathi Coming",
    artist: "Anirudh Ravichander",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/e/ef/Vaathi_Coming_Poster.jpg"
  },
  {
    title: "Aaluma Doluma",
    artist: "Anirudh Ravichander",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/d/d7/Aaluma_Doluma_Poster.jpg"
  },
  {
    title: "Rowdy Baby (Remix)",
    artist: "Various Artists",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/7/7e/Rowdy_Baby_Song_Poster.jpg"
  },
  {
    title: "Jimikki Kammal",
    artist: "Vijay Yesudas, Renjith Unni",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/8/8d/Jimikki_Kammal_Poster.jpg"
  },
  {
    title: "Saami Saami",
    artist: "Vishal & Shekhar",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/a/ae/Saami_Saami_Poster.jpg"
  },
  {
    title: "Enjoy Enjaami",
    artist: "Dhee, Arivu",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/2/23/Enjoy_Enjaami_Poster.jpg"
  },
  {
    title: "Anbil Avan",
    artist: "Sid Sriram",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/9/9f/Anbil_Avan_Poster.jpg"
  },
  {
    title: "Pookkalae Sattru Oyivedungal",
    artist: "Hariharan, Harini",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    img: "https://upload.wikimedia.org/wikipedia/en/4/4f/Pookkalae_Sattru_Oyivedungal_Poster.jpg"
  }
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const albumArt = document.getElementById("album-art");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const playlistEl = document.getElementById("playlist");

let currentSongIndex = 0;
let isPlaying = false;

// Load song details into the player UI
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  albumArt.src = song.img;
  updateActiveSong();
}

// Play the song
function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.innerHTML = "&#10074;&#10074;"; // Pause icon
}

// Pause the song
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.innerHTML = "&#9654;"; // Play icon
}

// Toggle play/pause
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

// Play previous song
prevBtn.addEventListener("click", () => {
  currentSongIndex--;
  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }
  loadSong(currentSongIndex);
  playSong();
});

// Play next song
nextBtn.addEventListener("click", () => {
  currentSongIndex++;
  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }
  loadSong(currentSongIndex);
  playSong();
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = ${progressPercent}%;
  }
});

// Click on progress bar to seek
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
});

// When song ends, play next automatically
audio.addEventListener("ended", () => {
  nextBtn.click();
});

// Populate playlist UI
function populatePlaylist() {
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = ${song.title} - ${song.artist};
    li.addEventListener("click", () => {
      currentSongIndex = index;
      loadSong(currentSongIndex);
      playSong();
    });
    playlistEl.appendChild(li);
  });
}

function updateActiveSong() {
  const items = playlistEl.querySelectorAll("li");
  items.forEach((item, idx) => {
    item.classList.toggle("active", idx === currentSongIndex);
  });
}

// Initialize
populatePlaylist();
loadSong(currentSongIndex);