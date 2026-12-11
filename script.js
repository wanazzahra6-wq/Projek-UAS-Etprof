/* =========================================================
   FIND THE HOAX - LOGIKA PERMAINAN (script.js)
   Kelompok 9 - Etika Profesi Ilmu Komputer USU
========================================================= */

const STORAGE_KEY = 'findTheHoax_data_v1';

const DEFAULT_PROGRESS = {
  playerName: 'Detektif Anonim',
  highScores: {
    mudah: 0,
    sedang: 0,
    susah: 0
  },
  totalCorrect: 0,
  totalWrong: 0,
  susahUnlocked: false
};

const LEVEL_INFO = {
  mudah: { label: 'DETEKTIF MAGANG', title: 'Mudah' },
  sedang: { label: 'DETEKTIF ANDAL', title: 'Sedang' },
  susah: { label: 'KEPALA DETEKTIF', title: 'Susah' }
};

let progress = loadProgress();

const gameState = {
  level: 'mudah',
  cases: [],
  currentIndex: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  clueStage: 0,
  isAnswered: false
};

/* =========================================================
   REFERENSI ELEMEN DOM
========================================================= */
const topNavbar = document.getElementById('top-navbar');
const navPlayerName = document.getElementById('nav-player-name');
const navButtons = document.querySelectorAll('.nav-btn');
const screens = document.querySelectorAll('.screen');

const btnMulai = document.getElementById('btn-mulai');
const btnSelesai = document.getElementById('btn-selesai');
const btnPanduan = document.getElementById('btn-panduan');
const formNama = document.getElementById('form-nama');
const inputNama = document.getElementById('input-nama');

const levelButtons = document.querySelectorAll('[data-select-level]');
const btnLevelSusah = document.getElementById('btn-level-susah');

const caseTextEl = document.getElementById('case-text');
const playLevelLabel = document.getElementById('play-level-label');
const playCaseNumber = document.getElementById('play-case-number');
const playScoreEl = document.getElementById('play-score');
const btnMintaClue = document.getElementById('btn-minta-clue');
const clueCountEl = document.getElementById('clue-count');
const clueTitleEl = document.getElementById('clue-title');
const clueTextEl = document.getElementById('clue-text');
const decisionButtons = document.querySelectorAll('.decision-btn');

const feedbackStamp = document.getElementById('feedback-stamp');
const feedbackPoints = document.getElementById('feedback-points');
const feedbackStatus = document.getElementById('feedback-status');
const feedbackExplanation = document.getElementById('feedback-explanation');
const btnNextCase = document.getElementById('btn-next-case');

const laporanSkor = document.getElementById('laporan-skor');
const laporanAkurasi = document.getElementById('laporan-akurasi');
const laporanBenar = document.getElementById('laporan-benar');
const laporanSalah = document.getElementById('laporan-salah');
const laporanPangkat = document.getElementById('laporan-pangkat');
const btnMainLagi = document.getElementById('btn-main-lagi');
const btnLaporanBeranda = document.getElementById('btn-laporan-beranda');

const highScoreMudah = document.getElementById('high-score-mudah');
const highScoreSedang = document.getElementById('high-score-sedang');
const highScoreSusah = document.getElementById('high-score-susah');
const totalBenarEl = document.getElementById('total-benar');
const totalSalahEl = document.getElementById('total-salah');
const currentRankTitle = document.getElementById('current-rank-title');
const btnResetSkor = document.getElementById('btn-reset-skor');

const modalLocked = document.getElementById('modal-locked');
const btnCloseLocked = document.getElementById('btn-close-locked');
const modalSelesai = document.getElementById('modal-selesai');
const modalPlayerName = document.getElementById('modal-player-name');
const btnCloseSelesai = document.getElementById('btn-close-selesai');

/* =========================================================
   LOCALSTORAGE (SIMPAN, MUAT, RESET)
========================================================= */
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw);
    return {
      playerName: typeof parsed.playerName === 'string' && parsed.playerName.trim()
        ? parsed.playerName.trim()
        : DEFAULT_PROGRESS.playerName,
      highScores: {
        mudah: Number(parsed.highScores?.mudah) || 0,
        sedang: Number(parsed.highScores?.sedang) || 0,
        susah: Number(parsed.highScores?.susah) || 0
      },
      totalCorrect: Number(parsed.totalCorrect) || 0,
      totalWrong: Number(parsed.totalWrong) || 0,
      susahUnlocked: Boolean(parsed.susahUnlocked)
    };
  } catch (err) {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function resetProgress() {
  const konfirmasi = window.confirm(
    'Reset semua riwayat skor, total benar/salah, dan kunci kembali level Susah?'
  );
  if (!konfirmasi) return;

  progress.highScores = { mudah: 0, sedang: 0, susah: 0 };
  progress.totalCorrect = 0;
  progress.totalWrong = 0;
  progress.susahUnlocked = false;

  saveProgress();
  renderLevelCards();
  renderSkorScreen();
}

/* =========================================================
   NAVIGASI ANTAR-LAYAR & IDENTITAS PEMAIN
========================================================= */
function updatePlayerNameUI() {
  const displayName = progress.playerName || 'Detektif Anonim';
  if (navPlayerName) navPlayerName.textContent = displayName;
  if (modalPlayerName) modalPlayerName.textContent = displayName;
}

function showScreen(targetId) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.id === targetId);
  });

  const hideNavbarScreens = ['screen-beranda', 'screen-nama'];
  if (hideNavbarScreens.includes(targetId)) {
    topNavbar.classList.add('hidden');
  } else {
    topNavbar.classList.remove('hidden');
  }

  const activeNavTarget = ['screen-play', 'screen-feedback', 'screen-laporan'].includes(targetId)
    ? 'screen-kasus'
    : targetId;

  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === activeNavTarget);
  });

  if (targetId === 'screen-kasus') {
    renderLevelCards();
  } else if (targetId === 'screen-skor') {
    renderSkorScreen();
  }

  window.scrollTo(0, 0);
}

function confirmPlayerName(event) {
  if (event) event.preventDefault();
  const typedName = inputNama.value.trim();
  progress.playerName = typedName || 'Detektif Anonim';
  saveProgress();
  updatePlayerNameUI();
  showScreen('screen-kasus');
}

/* =========================================================
   RENDER LEVEL, SOAL, CLUE, DAN CEK JAWABAN
========================================================= */
function renderLevelCards() {
  if (progress.susahUnlocked) {
    btnLevelSusah.textContent = 'Buka Berkas';
    btnLevelSusah.classList.remove('locked');
  } else {
    btnLevelSusah.textContent = 'DIKUNCI';
    btnLevelSusah.classList.add('locked');
  }
}

function startLevel(levelKey) {
  if (levelKey === 'susah' && !progress.susahUnlocked) {
    openModal(modalLocked);
    return;
  }

  if (typeof CASES_DB === 'undefined' || !Array.isArray(CASES_DB[levelKey])) {
    alert('Data kasus tidak ditemukan. Pastikan file cases.js terhubung.');
    return;
  }

  gameState.level = levelKey;
  gameState.cases = CASES_DB[levelKey];
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.correct = 0;
  gameState.wrong = 0;
  gameState.clueStage = 0;
  gameState.isAnswered = false;

  renderCurrentCase();
  showScreen('screen-play');
}

function renderCurrentCase() {
  const currentCase = gameState.cases[gameState.currentIndex];
  const nomorKasus = String(gameState.currentIndex + 1).padStart(2, '0');
  const totalKasus = String(gameState.cases.length).padStart(2, '0');

  caseTextEl.textContent = currentCase.text;
  playLevelLabel.textContent = LEVEL_INFO[gameState.level].label;
  playCaseNumber.textContent = `${nomorKasus}/${totalKasus}`;
  playScoreEl.textContent = String(gameState.score);

  gameState.clueStage = 0;
  gameState.isAnswered = false;

  clueCountEl.textContent = '0';
  btnMintaClue.disabled = false;
  clueTitleEl.textContent = 'PETUNJUK ANALISIS';
  clueTextEl.textContent =
    'Baca naskah kasus di sebelah kiri dengan teliti.\n\nKlik tombol "MINTA CLUE" di atas jika butuh petunjuk bertahap (maksimal 3 clue per kasus).';
}

function requestClue() {
  const currentCase = gameState.cases[gameState.currentIndex];
  const maxClues = currentCase.clues.length;

  if (gameState.clueStage >= maxClues) return;

  gameState.clueStage += 1;
  clueCountEl.textContent = String(gameState.clueStage);
  clueTitleEl.textContent = `CLUE ${gameState.clueStage}`;
  clueTextEl.textContent = currentCase.clues[gameState.clueStage - 1];

  if (gameState.clueStage >= maxClues) {
    btnMintaClue.disabled = true;
  }
}

function formatStatusLabel(answer) {
  if (answer === 'BELUM TERVERIFIKASI') return 'Belum Terverifikasi';
  return answer;
}

function submitAnswer(selectedAnswer) {
  if (gameState.isAnswered) return;
  gameState.isAnswered = true;

  const currentCase = gameState.cases[gameState.currentIndex];
  const isCorrect = selectedAnswer === currentCase.answer;

  if (isCorrect) {
    gameState.score += 10;
    gameState.correct += 1;
    feedbackStamp.textContent = 'COMPLETED';
    feedbackStamp.className = 'stamp stamp-completed';
    feedbackPoints.textContent = '+10 POIN';
    feedbackPoints.className = 'points-indicator points-win';
  } else {
    gameState.wrong += 1;
    feedbackStamp.textContent = 'UNSOLVED';
    feedbackStamp.className = 'stamp stamp-unsolved';
    feedbackPoints.textContent = '-0 POIN';
    feedbackPoints.className = 'points-indicator points-lose';
  }

  playScoreEl.textContent = String(gameState.score);
  feedbackStatus.textContent = formatStatusLabel(currentCase.answer);
  feedbackExplanation.textContent = currentCase.explanation;

  const isLastCase = gameState.currentIndex + 1 >= gameState.cases.length;
  btnNextCase.textContent = isLastCase
    ? 'Lihat Laporan Akhir ->'
    : 'Lanjut Kasus Berikutnya ->';

  showScreen('screen-feedback');
}

function goToNextCase() {
  if (gameState.currentIndex + 1 < gameState.cases.length) {
    gameState.currentIndex += 1;
    renderCurrentCase();
    showScreen('screen-play');
  } else {
    finishSession();
  }
}

/* =========================================================
   LAPORAN AKHIR, PANGKAT, & HALAMAN SKOR
========================================================= */
function getSessionRank(score) {
  if (score >= 90) return 'Kepala Detektif';
  if (score >= 60) return 'Detektif Andal';
  return 'Detektif Magang';
}

function getOverallRank() {
  if (progress.highScores.susah >= 70) return 'Kepala Detektif';
  if (progress.highScores.sedang >= 70) return 'Detektif Andal';
  return 'Detektif Magang';
}

function finishSession() {
  const totalQuestions = gameState.cases.length || 10;
  const accuracy = Math.round((gameState.correct / totalQuestions) * 100);
  const sessionRank = getSessionRank(gameState.score);

  if (gameState.score > progress.highScores[gameState.level]) {
    progress.highScores[gameState.level] = gameState.score;
  }

  progress.totalCorrect += gameState.correct;
  progress.totalWrong += gameState.wrong;

  if (gameState.level === 'sedang' && gameState.score >= 70) {
    progress.susahUnlocked = true;
  }

  saveProgress();

  laporanSkor.textContent = String(gameState.score);
  laporanAkurasi.textContent = String(accuracy);
  laporanBenar.textContent = String(gameState.correct);
  laporanSalah.textContent = String(gameState.wrong);
  laporanPangkat.textContent = sessionRank;

  showScreen('screen-laporan');
}

function renderSkorScreen() {
  highScoreMudah.textContent = `Skor: ${progress.highScores.mudah}/100`;
  highScoreSedang.textContent = `Skor: ${progress.highScores.sedang}/100`;

  if (progress.susahUnlocked) {
    highScoreSusah.textContent = `Skor: ${progress.highScores.susah}/100`;
    highScoreSusah.classList.remove('status-locked-text');
  } else {
    highScoreSusah.textContent = 'Dikunci';
    highScoreSusah.classList.add('status-locked-text');
  }

  totalBenarEl.textContent = String(progress.totalCorrect);
  totalSalahEl.textContent = String(progress.totalWrong);
  currentRankTitle.textContent = getOverallRank();
}

/* =========================================================
   MODAL POP-UP
========================================================= */
function openModal(modalEl) {
  modalEl.classList.remove('hidden');
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
}

/* =========================================================
   EVENT LISTENERS & INISIALISASI
========================================================= */
btnMulai.addEventListener('click', () => {
  inputNama.value = progress.playerName === 'Detektif Anonim' ? '' : progress.playerName;
  showScreen('screen-nama');
  inputNama.focus();
});

btnPanduan.addEventListener('click', () => {
  showScreen('screen-panduan');
});

btnSelesai.addEventListener('click', () => {
  updatePlayerNameUI();
  openModal(modalSelesai);
});

formNama.addEventListener('submit', confirmPlayerName);

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    if (target) showScreen(target);
  });
});

levelButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedLevel = btn.dataset.selectLevel;
    if (selectedLevel) startLevel(selectedLevel);
  });
});

btnMintaClue.addEventListener('click', requestClue);

decisionButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const answer = btn.dataset.answer;
    if (answer) submitAnswer(answer);
  });
});

btnNextCase.addEventListener('click', goToNextCase);

btnMainLagi.addEventListener('click', () => {
  startLevel(gameState.level);
});

btnLaporanBeranda.addEventListener('click', () => {
  showScreen('screen-beranda');
});

if (btnResetSkor) {
  btnResetSkor.addEventListener('click', resetProgress);
}

btnCloseLocked.addEventListener('click', () => closeModal(modalLocked));
btnCloseSelesai.addEventListener('click', () => closeModal(modalSelesai));

[modalLocked, modalSelesai].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(modalLocked);
    closeModal(modalSelesai);
  }
});

// Inisialisasi saat halaman pertama kali dibuka
updatePlayerNameUI();
renderLevelCards();
renderSkorScreen();
showScreen('screen-beranda');
