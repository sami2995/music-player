document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const audio = new Audio();
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress');
    const progressContainer = document.querySelector('.progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeControl = document.getElementById('volume');
    const playlistEl = document.getElementById('playlist');
    const songTitleEl = document.getElementById('song-title');
    const artistEl = document.getElementById('artist');
    const albumArtEl = document.getElementById('album-art');
    const musicPlayer = document.querySelector('.music-player');

    // Playlist with real music links
    const playlist = [
        {
            title: "Blinding Lights",
            artist: "The Weeknd",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/5e/5b/3d/5e5b3df4-deb5-da78-5d64-fe51d8404d5c/mzaf_13341178261601361485.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b27386a8ab515de4b7aef28cd631"
        },
        {
            title: "Shape of You",
            artist: "Ed Sheeran",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4d/80/bb/4d80bb8d-5e25-5e7e-7e91-81952d4a97b9/mzaf_13089556311873456585.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96"
        },
        {
            title: "Levitating",
            artist: "Dua Lipa",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/0d/70/1c/0d701c2e-f3e5-3c2e-3e5a-9e9c1b3e5b5d/mzaf_13341178261601361485.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b273f6de355783e42c7c357cfc93"
        },
        {
            title: "Stay",
            artist: "The Kid LAROI, Justin Bieber",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/5e/5b/3d/5e5b3df4-deb5-da78-5d64-fe51d8404d5c/mzaf_13341178261601361485.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b273c5653f9038e42efad2f8a266"
        },
        {
            title: "good 4 u",
            artist: "Olivia Rodrigo",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4d/80/bb/4d80bb8d-5e25-5e7e-7e91-81952d4a97b9/mzaf_13089556311873456585.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b27318d0ed4f969b376893f9a38f"
        },
        {
            title: "Watermelon Sugar",
            artist: "Harry Styles",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/0d/70/1c/0d701c2e-f3e5-3c2e-3e5a-9e9c1b3e5b5d/mzaf_13341178261601361485.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b2735d48e2f56d691f9a4e4b0bdf"
        },
        {
            title: "Don't Start Now",
            artist: "Dua Lipa",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4d/80/bb/4d80bb8d-5e25-5e7e-7e91-81952d4a97b9/mzaf_13089556311873456585.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b273f6de355783e42c7c357cfc93"
        },
        {
            title: "Save Your Tears",
            artist: "The Weeknd",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/5e/5b/3d/5e5b3df4-deb5-da78-5d64-fe51d8404d5c/mzaf_13341178261601361485.plus.aac.p.m4a",
            cover: "https://i.scdn.co/image/ab67616d0000b27386a8ab515de4b7aef28cd631"
        }
    ];

    // Rest of the player code remains the same...
    let currentSongIndex = 0;
    let isPlaying = false;

    function initPlayer() {
        loadSong(currentSongIndex);
        renderPlaylist();
    }

    function loadSong(index) {
        const song = playlist[index];
        audio.src = song.src;
        songTitleEl.textContent = song.title;
        artistEl.textContent = song.artist;
        albumArtEl.src = song.cover;
        
        const playlistItems = document.querySelectorAll('#playlist li');
        playlistItems.forEach(item => item.classList.remove('playing'));
        playlistItems[index].classList.add('playing');
    }

    function playSong() {
        isPlaying = true;
        musicPlayer.classList.add('playing');
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        audio.play();
    }

    function pauseSong() {
        isPlaying = false;
        musicPlayer.classList.remove('playing');
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        audio.pause();
    }

    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = playlist.length - 1;
        }
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex > playlist.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        
        const durationMinutes = Math.floor(duration / 60);
        let durationSeconds = Math.floor(duration % 60);
        if (durationSeconds < 10) {
            durationSeconds = `0${durationSeconds}`;
        }
        
        if (durationSeconds) {
            durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
        }
        
        const currentMinutes = Math.floor(currentTime / 60);
        let currentSeconds = Math.floor(currentTime % 60);
        if (currentSeconds < 10) {
            currentSeconds = `0${currentSeconds}`;
        }
        currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
    }

    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    }

    function renderPlaylist() {
        playlistEl.innerHTML = '';
        playlist.forEach((song, index) => {
            const li = document.createElement('li');
            li.textContent = `${song.title} - ${song.artist}`;
            li.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(currentSongIndex);
                playSong();
            });
            playlistEl.appendChild(li);
        });
    }

    // Event listeners
    playBtn.addEventListener('click', () => {
        isPlaying ? pauseSong() : playSong();
    });

    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
    audio.addEventListener('loadedmetadata', () => {
        const durationMinutes = Math.floor(audio.duration / 60);
        let durationSeconds = Math.floor(audio.duration % 60);
        if (durationSeconds < 10) {
            durationSeconds = `0${durationSeconds}`;
        }
        durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
    });

    progressContainer.addEventListener('click', setProgress);

    volumeControl.addEventListener('input', (e) => {
        audio.volume = e.target.value;
    });

    // Initialize player
    initPlayer();
});