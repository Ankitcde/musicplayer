document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginContainer = document.getElementById('login-container');
    const playerContainer = document.getElementById('player-container');
    const logoutBtn = document.getElementById('logout-btn');
    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.querySelector('.progress');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const playlist = document.getElementById('playlist');
    const fileInput = document.getElementById('file-input');
    const addSongBtn = document.getElementById('add-song-btn');
    const loginError = document.getElementById('login-error');

    let currentSongIndex = 0;
    let songs = [
        { title: 'Sample Song 1', src: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' },
        { title: 'Sample Song 2', src: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav' }
    ];

    // Login simulation
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (username && password) {
            localStorage.setItem('loggedIn', 'true');
            showPlayer();
        } else {
            loginError.style.display = 'block';
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedIn');
        showLogin();
    });

    function showPlayer() {
        loginContainer.style.display = 'none';
        playerContainer.style.display = 'block';
        loadPlaylist();
        loadSong(currentSongIndex);
    }

    function showLogin() {
        playerContainer.style.display = 'none';
        loginContainer.style.display = 'block';
    }

    // Check if logged in
    if (localStorage.getItem('loggedIn')) {
        showPlayer();
    }

    // Playlist
    function loadPlaylist() {
        playlist.innerHTML = '';
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.textContent = song.title;
            li.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(index);
                playSong();
            });
            if (index === currentSongIndex) li.classList.add('active');
            playlist.appendChild(li);
        });
    }

    function loadSong(index) {
        audioPlayer.src = songs[index].src;
        updateActiveSong();
    }

    function updateActiveSong() {
        document.querySelectorAll('#playlist li').forEach((li, index) => {
            li.classList.toggle('active', index === currentSongIndex);
        });
    }

    // Audio controls
    playPauseBtn.addEventListener('click', () => {
        if (audioPlayer.paused) {
            playSong();
        } else {
            pauseSong();
        }
    });

    function playSong() {
        audioPlayer.play();
        playPauseBtn.textContent = 'Pause';
    }

    function pauseSong() {
        audioPlayer.pause();
        playPauseBtn.textContent = 'Play';
    }

    prevBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
        playSong();
    });

    nextBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
        playSong();
    });

    // Progress bar
    audioPlayer.addEventListener('timeupdate', () => {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.style.width = `${progress}%`;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audioPlayer.duration);
    });

    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;
        audioPlayer.currentTime = (clickX / width) * duration;
    });

    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }

    // Add song
    addSongBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        for (let file of files) {
            const url = URL.createObjectURL(file);
            songs.push({ title: file.name, src: url });
        }
        loadPlaylist();
    });

    // Auto next
    audioPlayer.addEventListener('ended', () => {
        nextBtn.click();
    });
});
