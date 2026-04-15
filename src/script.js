let currentLevel = 1;
let currentScore = 0;

// Fungsi navigasi skrin
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
}

// Mula Game
function startGame(level) {
    currentLevel = level;
    currentScore = 0;
    document.getElementById('active-level').innerText = level;
    document.getElementById('current-score').innerText = currentScore;
    document.getElementById('loot').style.display = 'block'; // Reset item
    showScreen('game-screen');
}

// Mekanik Point
function collectPoint() {
    currentScore += 100;
    document.getElementById('current-score').innerText = currentScore;
    
    // Efek barang hilang bila dicuri
    const loot = document.getElementById('loot');
    loot.style.display = 'none';
    
    // Munculkan balik selepas 2 saat (simulasi barang baru)
    setTimeout(() => {
        loot.style.display = 'block';
        loot.style.right = Math.random() * 200 + 'px'; // Random posisi
    }, 2000);
}

// Habis Level & Simpan Data
function finishLevel() {
    const key = `bob_score_lvl_${currentLevel}`;
    const highScore = localStorage.getItem(key) || 0;

    if (currentScore > highScore) {
        localStorage.setItem(key, currentScore);
        alert(`REKOD BARU! Anda berjaya mencuri ${currentScore} mata!`);
    } else {
        alert(`Level Selesai! Mata anda: ${currentScore}`);
    }
    
    showScreen('level-selector');
}

// Papar Checkpoint
function showCheckpoint() {
    const display = document.getElementById('points-list');
    display.innerHTML = ""; // Bersihkan list lama

    let hasData = false;
    for (let i = 1; i <= 3; i++) {
        const score = localStorage.getItem(`bob_score_lvl_${i}`);
        if (score) {
            display.innerHTML += `<p>Level ${i}: <strong>${score} Points</strong> ✅</p>`;
            hasData = true;
        } else {
            display.innerHTML += `<p>Level ${i}: <i>Belum dimainkan</i></p>`;
        }
    }

    if (!hasData) {
        display.innerHTML = "<p>Tiada rekod dijumpai. Jom mula mencuri!</p>";
    }

    showScreen('checkpoint-screen');
}

// Inisialisasi: Papar Menu Utama bila load
window.onload = () => {
    showScreen('main-menu');
};