// Danh sách 15 bài hát từ hình ảnh
const songList = [
    { id: 1, title: "Đường Xưa", artist: "Quốc Dũng - Nguyễn Đức Cường", file: "../music/01_Duong_Xua.mp3" },
    { id: 2, title: "Ta Chẳng Còn Ai", artist: "Đức Trí", file: "../music/02_Ta_Chang_Con_Ai.mp3" },
    { id: 3, title: "E Là Không Thể", artist: "Đông Thiên Đức", file: "../music/03_E_La_Khong_The.mp3" },
    { id: 4, title: "Mối Tình Không Tên", artist: "Đinh Nguyên - Lê Chí Trung", file: "../music/04_Moi_Tinh_Khong_Ten.mp3" },
    { id: 5, title: "Rất Lâu Rồi Mới Khóc", artist: "Lê Cương", file: "../music/05_Rat_Lau_Roi_Moi_Khoc.mp3" },
    { id: 6, title: "Khóa Ly Biệt", artist: "Đông Thiên Đức", file: "../music/06_Khoa_Ly_Biet.mp3" },
    { id: 7, title: "Đừng Hẹn Kiếp Sau", artist: "Đinh Dũng", file: "../music/07_Dung_Hen_Kiep_Sau.mp3" },
    { id: 8, title: "Ai Ngờ Em Giờ Chơi Vơi", artist: "Junki Trần Hòa - Trung Ngon", file: "../music/08_Ai_Ngo_Em_Gio_Choi_Voi.mp3" },
    { id: 9, title: "Từ Lúc Mình Chia Tay", artist: "Thái Thịnh", file: "../music/09_Tu_Luc_Minh_Chia_Tay.mp3" },
    { id: 10, title: "Chưa Bao Giờ", artist: "Việt Anh", file: "../music/10_Chua_Bao_Gio.mp3" },
    { id: 11, title: "Những Tiếng Thở Dài", artist: "Nguyễn Minh Cường", file: "../music/11_Nhung_Tieng_Tho_Dai.mp3" },
    { id: 12, title: "Nàng Thơ", artist: "Hoàng Dũng", file: "../music/12_Nang_Tho.mp3" },
    { id: 13, title: "Chiều Nay Không Có Mưa Bay", artist: "Châu Minh Tuấn", file: "../music/13_Chieu_Nay_Khong_Co_Mua_Bay.mp3" },
    { id: 14, title: "Dành Hết Xuân Thì Để Chờ Nhau", artist: "Vũ", file: "../music/14_Danh_Het_Xuan_Thi_De_Cho_Nhau.mp3" },
    { id: 15, title: "Thanh Xuân", artist: "Da LAB", file: "../music/15_Thanh_Xuan.mp3" }
];

// Player state
let currentSongIndex = -1;
let isPlaying = false;
let isShuffled = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let volume = 0.7;
let shuffleOrder = [];

// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const progressHandle = document.getElementById('progressHandle');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const albumArt = document.getElementById('albumArt');
const playlist = document.getElementById('playlist');
const volumeBtn = document.getElementById('volumeBtn');
const volumeBar = document.getElementById('volumeBar');
const volumeLevel = document.getElementById('volumeLevel');
const fileInput = document.getElementById('fileInput');
const addFilesBtn = document.getElementById('addFilesBtn');
const backgroundBlur = document.getElementById('backgroundBlur');

// Initialize
function init() {
    renderPlaylist();
    setupEventListeners();
    audio.volume = volume;
    volumeLevel.style.width = `${volume * 100}%`;
}

// Render playlist
function renderPlaylist() {
    if (songList.length === 0) {
        playlist.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-music"></i>
                <p>Chưa có bài hát nào</p>
                <small>Nhấn nút + để thêm nhạc</small>
            </div>
        `;
        return;
    }

    playlist.innerHTML = songList.map((song, index) => `
        <div class="playlist-item ${index === currentSongIndex ? 'active' : ''}" data-index="${index}">
            <span class="item-number">${index + 1}</span>
            <span class="item-play-icon">
                <i class="fas ${index === currentSongIndex && isPlaying ? 'fa-pause' : 'fa-play'}"></i>
            </span>
            <div class="item-thumbnail">
                <i class="fas fa-music"></i>
            </div>
            <div class="item-info">
                <div class="item-title">${song.title}</div>
                <div class="item-artist">${song.artist}</div>
            </div>
            <span class="item-duration" id="duration-${index}">--:--</span>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.playlist-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            if (index === currentSongIndex && isPlaying) {
                pause();
            } else if (index === currentSongIndex) {
                play();
            } else {
                playSong(index);
            }
        });
    });
}

// Play song
function playSong(index) {
    if (index < 0 || index >= songList.length) return;
    
    currentSongIndex = index;
    const song = songList[index];
    
    audio.src = song.file;
    audio.load();
    
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    
    // Update background colors based on song
    const colors = [
        'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        'linear-gradient(135deg, #2d132c 0%, #4a1942 50%, #6a1b4d 100%)',
        'linear-gradient(135deg, #0a3d62 0%, #3c6382 50%, #60a3bc 100%)',
        'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #3867d6 100%)',
        'linear-gradient(135deg, #134e5e 0%, #2d6a7c 50%, #71b280 100%)'
    ];
    backgroundBlur.style.background = colors[index % colors.length];
    
    play();
    updatePlaylistUI();
}

// Play
function play() {
    audio.play().then(() => {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        document.body.classList.add('playing');
        updatePlaylistUI();
    }).catch(err => {
        console.log('Playback error:', err);
        // Show notification if file not found
        if (err.name === 'NotSupportedError' || audio.error) {
            showNotification(`Không tìm thấy file: ${songList[currentSongIndex].title}`);
        }
    });
}

// Pause
function pause() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    document.body.classList.remove('playing');
    updatePlaylistUI();
}

// Toggle play/pause
function togglePlay() {
    if (currentSongIndex === -1) {
        playSong(0);
    } else if (isPlaying) {
        pause();
    } else {
        play();
    }
}

// Next song
function nextSong() {
    let nextIndex;
    
    if (isShuffled) {
        const currentShuffleIndex = shuffleOrder.indexOf(currentSongIndex);
        nextIndex = shuffleOrder[(currentShuffleIndex + 1) % shuffleOrder.length];
    } else {
        nextIndex = (currentSongIndex + 1) % songList.length;
    }
    
    playSong(nextIndex);
}

// Previous song
function prevSong() {
    // If more than 3 seconds in, restart current song
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    
    let prevIndex;
    
    if (isShuffled) {
        const currentShuffleIndex = shuffleOrder.indexOf(currentSongIndex);
        prevIndex = shuffleOrder[(currentShuffleIndex - 1 + shuffleOrder.length) % shuffleOrder.length];
    } else {
        prevIndex = (currentSongIndex - 1 + songList.length) % songList.length;
    }
    
    playSong(prevIndex);
}

// Toggle shuffle
function toggleShuffle() {
    isShuffled = !isShuffled;
    shuffleBtn.classList.toggle('active', isShuffled);
    
    if (isShuffled) {
        // Create shuffle order
        shuffleOrder = [...Array(songList.length).keys()];
        for (let i = shuffleOrder.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffleOrder[i], shuffleOrder[j]] = [shuffleOrder[j], shuffleOrder[i]];
        }
    }
}

// Toggle repeat
function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;
    repeatBtn.classList.toggle('active', repeatMode > 0);
    
    if (repeatMode === 2) {
        repeatBtn.innerHTML = '<i class="fas fa-repeat"></i><span style="font-size: 0.6rem; position: absolute; bottom: 5px;">1</span>';
    } else {
        repeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
    }
}

// Update progress bar
function updateProgress() {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${percent}%`;
        progressHandle.style.left = `${percent}%`;
        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
}

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Seek
function seek(e) {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
}

// Set volume
function setVolume(e) {
    const rect = volumeBar.getBoundingClientRect();
    volume = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.volume = volume;
    volumeLevel.style.width = `${volume * 100}%`;
    updateVolumeIcon();
}

// Toggle mute
function toggleMute() {
    if (audio.volume > 0) {
        audio.dataset.prevVolume = audio.volume;
        audio.volume = 0;
        volume = 0;
    } else {
        volume = parseFloat(audio.dataset.prevVolume) || 0.7;
        audio.volume = volume;
    }
    volumeLevel.style.width = `${volume * 100}%`;
    updateVolumeIcon();
}

// Update volume icon
function updateVolumeIcon() {
    let icon;
    if (volume === 0) {
        icon = 'fa-volume-xmark';
    } else if (volume < 0.5) {
        icon = 'fa-volume-low';
    } else {
        icon = 'fa-volume-high';
    }
    volumeBtn.innerHTML = `<i class="fas ${icon}"></i>`;
}

// Handle song end
function handleSongEnd() {
    if (repeatMode === 2) {
        // Repeat one
        audio.currentTime = 0;
        play();
    } else if (repeatMode === 1 || currentSongIndex < songList.length - 1) {
        // Repeat all or not at end
        nextSong();
    } else {
        // No repeat and at end
        pause();
        currentSongIndex = 0;
        updatePlaylistUI();
    }
}

// Update playlist UI
function updatePlaylistUI() {
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
        const isActive = index === currentSongIndex;
        item.classList.toggle('active', isActive);
        const icon = item.querySelector('.item-play-icon i');
        if (icon) {
            icon.className = `fas ${isActive && isPlaying ? 'fa-pause' : 'fa-play'}`;
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.9);
        color: #333;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 1000;
        font-size: 14px;
        animation: fadeIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add files from input
function handleFileInput(e) {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        const url = URL.createObjectURL(file);
        const title = file.name.replace(/\.[^/.]+$/, '');
        songList.push({
            id: songList.length + 1,
            title: title,
            artist: 'Unknown Artist',
            file: url
        });
    });
    renderPlaylist();
    fileInput.value = '';
}

// Setup event listeners
function setupEventListeners() {
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audio.duration);
    });
    audio.addEventListener('ended', handleSongEnd);
    audio.addEventListener('error', (e) => {
        console.log('Audio error:', e);
    });
    
    progressBar.addEventListener('click', seek);
    volumeBar.addEventListener('click', setVolume);
    volumeBtn.addEventListener('click', toggleMute);
    
    addFilesBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileInput);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowRight':
                audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
                break;
            case 'ArrowLeft':
                audio.currentTime = Math.max(0, audio.currentTime - 5);
                break;
            case 'ArrowUp':
                volume = Math.min(1, volume + 0.1);
                audio.volume = volume;
                volumeLevel.style.width = `${volume * 100}%`;
                updateVolumeIcon();
                break;
            case 'ArrowDown':
                volume = Math.max(0, volume - 0.1);
                audio.volume = volume;
                volumeLevel.style.width = `${volume * 100}%`;
                updateVolumeIcon();
                break;
            case 'KeyN':
                nextSong();
                break;
            case 'KeyP':
                prevSong();
                break;
        }
    });
    
    // Drag progress
    let isDraggingProgress = false;
    progressBar.addEventListener('mousedown', () => isDraggingProgress = true);
    document.addEventListener('mouseup', () => isDraggingProgress = false);
    document.addEventListener('mousemove', (e) => {
        if (isDraggingProgress) seek(e);
    });
    
    // Drag volume
    let isDraggingVolume = false;
    volumeBar.addEventListener('mousedown', () => isDraggingVolume = true);
    document.addEventListener('mouseup', () => isDraggingVolume = false);
    document.addEventListener('mousemove', (e) => {
        if (isDraggingVolume) setVolume(e);
    });
}

// Start app
init();
