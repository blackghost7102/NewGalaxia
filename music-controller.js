// Control de música de fondo
let backgroundMusic;
let isPlaying = false;

// Inicializar controles de música
function initMusicControls() {
    backgroundMusic = document.getElementById('backgroundMusic');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const muteBtn = document.getElementById('muteBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const startScreen = document.getElementById('startScreen');
    
    // Configurar volumen inicial
    backgroundMusic.volume = 0.7;
    
    // Pantalla de inicio para activar audio (requisito de navegadores)
    startScreen.addEventListener('click', function() {
        startScreen.classList.add('hidden');
        playMusic();
    });
    
    // Botón Play/Pause
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Botón Mute
    muteBtn.addEventListener('click', toggleMute);
    
    // Control de volumen
    volumeSlider.addEventListener('input', function() {
        backgroundMusic.volume = this.value / 100;
        if (this.value == 0) {
            showMuteIcon(true);
        } else {
            showMuteIcon(false);
        }
    });
    
    // Detectar cuando la música termina (aunque está en loop)
    backgroundMusic.addEventListener('ended', function() {
        isPlaying = false;
        updatePlayPauseIcon();
    });
    
    // Detectar errores al cargar
    backgroundMusic.addEventListener('error', function(e) {
        console.warn('No se pudo cargar el archivo musica.mp3. Asegúrate de que el archivo existe en la carpeta.');
    });
}

// Reproducir música
function playMusic() {
    backgroundMusic.play()
        .then(() => {
            isPlaying = true;
            updatePlayPauseIcon();
        })
        .catch(error => {
            console.log('Error al reproducir música:', error);
        });
}

// Pausar música
function pauseMusic() {
    backgroundMusic.pause();
    isPlaying = false;
    updatePlayPauseIcon();
}

// Toggle Play/Pause
function togglePlayPause() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

// Toggle Mute
function toggleMute() {
    backgroundMusic.muted = !backgroundMusic.muted;
    showMuteIcon(backgroundMusic.muted);
}

// Actualizar icono de play/pause
function updatePlayPauseIcon() {
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    
    if (isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

// Mostrar/ocultar icono de mute
function showMuteIcon(muted) {
    const volumeIcon = document.getElementById('volumeIcon');
    const muteIcon = document.getElementById('muteIcon');
    
    if (muted) {
        volumeIcon.style.display = 'none';
        muteIcon.style.display = 'block';
    } else {
        volumeIcon.style.display = 'block';
        muteIcon.style.display = 'none';
    }
}

// Atajos de teclado
document.addEventListener('keydown', function(e) {
    // Espacio = Play/Pause
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
    }
    // M = Mute
    if (e.code === 'KeyM') {
        toggleMute();
    }
});

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMusicControls);
} else {
    initMusicControls();
}
