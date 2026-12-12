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
  clueStage: 1,
  isAnswered: false
};

/* =========================================================
   REFERENSI ELEMEN DOM (SESUAI ID DI INDEX.HTML)
========================================================= */
const screens = document.querySelectorAll('.screen');
const inputNama = document.getElementById('input-player-name');
const btnLevelSusah = document.getElementById('btn-level-susah');

const caseTextEl = document.getElementById('case-text');
const playLevelLabel = document.getElementById('hud-level');
const playCaseNumber = document.getElementById('hud-case');
const playScoreEl = document.getElementById('hud-score');
const btnMintaClue = document.getElementById('btn-clue');
const clueTitleEl = document.getElementById('clue-title');
const clueTextEl = document.getElementById('clue-text');

const feedbackStamp = document.getElementById('feedback-stamp');
const feedbackPoints = document.getElementById('feedback-points');
const feedbackStatus = document.getElementById('feedback-status');
const feedbackExplanation = document.getElementById('feedback-desc');
const btnNextCase = document.getElementById('btn-next-case');

const laporanSkor = document.getElementById('report-score');
const laporanAkurasi = document.getElementById('report-accuracy');
const laporanBenar = document.getElementById('report-correct');
const laporanSalah = document.getElementById('report-wrong');
const laporanPangkat = document.getElementById('report-rank');
const laporanEval = document.getElementById('report-eval');

const highScoreMudah = document.getElementById('best-score-mudah');
const highScoreSedang = document.getElementById('best-score-sedang');
const highScoreSusah = document.getElementById('best-score-susah');
const totalBenarEl = document.getElementById('summary-total-correct');
const totalSalahEl = document.getElementById('summary-total-wrong');
const currentRankTitle = document.getElementById('summary-current-rank');
const summaryPlayerName = document.getElementById('summary-player-name');

const infoModal = document.getElementById('info-modal');
const modalTitleEl = document.getElementById('modal-title');
const modalMsgEl = document.getElementById('modal-msg');

/* =========================================================
   LOCALSTORAGE (SIMPAN, MUAT, RESET)
========================================================= */
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw);
    return {
      playerName:
        typeof parsed.playerName === 'string' && parsed.playerName.trim()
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

// Penghubung untuk onclick="resetSavedProgress()" di index.html
function resetSavedProgress() {
  resetProgress();
}

/* =========================================================
   NAVIGASI ANTAR-LAYAR & IDENTITAS PEMAIN
========================================================= */
function updatePlayerNameUI() {
  const displayName = progress.playerName || 'Detektif Anonim';
  document.querySelectorAll('[data-player-badge]').forEach((el) => {
    el.textContent = `Detektif: ${displayName}`;
  });
}

function showScreen(targetId) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.id === targetId);
  });

  updatePlayerNameUI();

  if (targetId === 'screen-levels') {
    renderLevelCards();
  } else if (targetId === 'screen-score') {
    renderSkorScreen();
  }

  window.scrollTo(0, 0);
}

// Penghubung untuk onclick="goToScreen(...)" di index.html
function goToScreen(targetId) {
  showScreen(targetId);
}

// Penghubung untuk onclick="goToNameScreen()" di index.html
function goToNameScreen() {
  showScreen('screen-name');
  if (inputNama) {
    inputNama.value = progress.playerName === 'Detektif Anonim' ? '' : progress.playerName;
    inputNama.focus();
  }
}

function confirmPlayerName(event) {
  if (event) event.preventDefault();
  const typedName = inputNama ? inputNama.value.trim() : '';
  progress.playerName = typedName || 'Detektif Anonim';
  saveProgress();
  updatePlayerNameUI();
  showScreen('screen-levels');
}

/* =========================================================
   RENDER LEVEL, SOAL, CLUE, DAN CEK JAWABAN
========================================================= */
function renderLevelCards() {
  if (!btnLevelSusah) return;

  if (progress.susahUnlocked) {
    btnLevelSusah.textContent = 'Buka Berkas';
    btnLevelSusah.classList.remove('locked');
  } else {
    btnLevelSusah.textContent = 'DIKUNCI';
    btnLevelSusah.classList.add('locked');
  }
}

// Penghubung untuk onclick="handleHardLevelClick()" di index.html
function handleHardLevelClick() {
  startLevel('susah');
}

function startLevel(levelKey) {
  if (levelKey === 'susah' && !progress.susahUnlocked) {
    openModal(
      'Berkas Tingkat Susah Terkunci',
      'Selesaikan berkas tingkat Sedang dengan skor minimal 70 untuk membuka kasus tingkat Susah!'
    );
    return;
  }

  if (typeof CASES_DB === 'undefined' || !Array.isArray(CASES_DB[levelKey])) {
    openModal(
      'Data Kasus Tidak Ditemukan',
      'Pastikan file cases.js terhubung dan berada di folder yang sama dengan index.html.'
    );
    return;
  }

  gameState.level = levelKey;
  gameState.cases = CASES_DB[levelKey];
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.correct = 0;
  gameState.wrong = 0;
  gameState.clueStage = 1;
  gameState.isAnswered = false;

  renderCurrentCase();
  showScreen('screen-play');
}

// Penghubung untuk onclick="startGame(...)" di index.html
function startGame(levelKey) {
  startLevel(levelKey);
}

function renderCurrentCase() {
  const currentCase = gameState.cases[gameState.currentIndex];
  const nomorKasus = String(gameState.currentIndex + 1).padStart(2, '0');
  const totalKasus = String(gameState.cases.length).padStart(2, '0');

  caseTextEl.textContent = currentCase.text;
  playLevelLabel.textContent = `LEVEL: ${LEVEL_INFO[gameState.level].label}`;
  playCaseNumber.textContent = `KASUS: ${nomorKasus}/${totalKasus}`;
  playScoreEl.textContent = `SKOR: ${gameState.score}`;

  gameState.clueStage = 1;
  gameState.isAnswered = false;

  btnMintaClue.textContent = `MINTA CLUE (1/${currentCase.clues.length})`;
  clueTitleEl.textContent = 'CLUE 1';
  clueTextEl.textContent = currentCase.clues[0] || '';
}

function requestClue() {
  const currentCase = gameState.cases[gameState.currentIndex];
  const maxClues = currentCase.clues.length;

  // Berputar 1/3 -> 2/3 -> 3/3 -> kembali ke 1/3
  gameState.clueStage = (gameState.clueStage % maxClues) + 1;
  btnMintaClue.textContent = `MINTA CLUE (${gameState.clueStage}/${maxClues})`;
  clueTitleEl.textContent = `CLUE ${gameState.clueStage}`;
  clueTextEl.textContent = currentCase.clues[gameState.clueStage - 1];
}

// Penghubung untuk onclick="revealNextClue()" di index.html
function revealNextClue() {
  requestClue();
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
    feedbackStamp.className = 'stamp-badge stamp-completed';
    feedbackPoints.textContent = '+10 POIN';
    feedbackPoints.className = 'points-earned points-plus';
  } else {
    gameState.wrong += 1;
    feedbackStamp.textContent = 'UNSOLVED';
    feedbackStamp.className = 'stamp-badge stamp-unsolved';
    feedbackPoints.textContent = '-0 POIN';
    feedbackPoints.className = 'points-earned points-minus';
  }

  playScoreEl.textContent = `SKOR: ${gameState.score}`;
  feedbackStatus.textContent = `Status Asli: ${formatStatusLabel(currentCase.answer)}`;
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

// Penghubung untuk onclick="nextCase()" dan onclick="replayCurrentLevel()" di index.html
function nextCase() {
  goToNextCase();
}

function replayCurrentLevel() {
  startLevel(gameState.level);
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
  if (progress.highScores.mudah > 0 || progress.highScores.sedang > 0) return 'Detektif Magang';
  return 'Detektif Pemula';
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

  let unlockNotice = '';
  if (gameState.level === 'sedang' && gameState.score >= 70 && !progress.susahUnlocked) {
    progress.susahUnlocked = true;
    unlockNotice = ' Selamat! Berkas tingkat SUSAH (Kepala Detektif) kini terbuka.';
  }

  saveProgress();

  laporanSkor.textContent = `SKOR AKHIR: ${gameState.score} / 100`;
  laporanAkurasi.textContent = `AKURASI: ${accuracy}%`;
  laporanBenar.textContent = `Benar : ${gameState.correct}`;
  laporanSalah.textContent = `Salah : ${gameState.wrong}`;
  laporanPangkat.textContent = `Pangkat : ${sessionRank}`;

  if (laporanEval) {
    const evalText =
      gameState.score >= 80
        ? 'Analisis sangat tajam! Kamu teliti memeriksa sumber, bukti, dan konteks berita.'
        : gameState.score >= 60
        ? 'Kerja bagus, Detektif. Periksa kembali detail tanggal dan sumber sebelum memutuskan.'
        : 'Terus berlatih! Gunakan Buku Panduan dan manfaatkan 3 clue pada tiap kasus.';
    laporanEval.textContent = evalText + unlockNotice;
  }

  showScreen('screen-report');
}

function renderSkorScreen() {
  highScoreMudah.textContent = `Skor: ${progress.highScores.mudah}/100`;
  highScoreSedang.textContent = `Skor: ${progress.highScores.sedang}/100`;

  if (progress.susahUnlocked) {
    highScoreSusah.textContent = `Skor: ${progress.highScores.susah}/100`;
    highScoreSusah.classList.remove('locked-text');
  } else {
    highScoreSusah.textContent = 'Dikunci';
    highScoreSusah.classList.add('locked-text');
  }

  totalBenarEl.textContent = `Total Benar : ${progress.totalCorrect}`;
  totalSalahEl.textContent = `Total Salah : ${progress.totalWrong}`;
  currentRankTitle.textContent = getOverallRank();
  if (summaryPlayerName) {
    summaryPlayerName.textContent = `Agen: ${progress.playerName}`;
  }
}

/* =========================================================
   MODAL POP-UP
========================================================= */
function openModal(title, message) {
  if (modalTitleEl) modalTitleEl.textContent = title;
  if (modalMsgEl) modalMsgEl.textContent = message;
  if (infoModal) infoModal.classList.add('active');
}

// Penghubung untuk onclick="openExitModal()" di index.html
function openExitModal() {
  openModal(
    'Sesi Investigasi Selesai',
    `Terima kasih telah bertugas, ${progress.playerName}! Silakan tutup tab browser ini untuk keluar dari permainan.`
  );
}

function closeModal() {
  if (infoModal) infoModal.classList.remove('active');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Inisialisasi saat halaman pertama kali dibuka
updatePlayerNameUI();
renderLevelCards();
renderSkorScreen();
showScreen('screen-landing');