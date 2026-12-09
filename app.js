const filmPlayer = document.querySelector('#film-player');
const filmPhase = document.querySelector('#film-phase');
const filmHeadline = document.querySelector('#film-headline');
const filmTranscript = document.querySelector('#film-transcript');
const filmCaption = document.querySelector('#film-caption');
const filmDial = document.querySelector('#film-dial');
const filmScoreLabel = document.querySelector('#film-score-label');
const filmScore = document.querySelector('#film-score');
const filmCategory = document.querySelector('#film-category');
const filmReadoutScore = document.querySelector('#film-readout-score');
const filmClock = document.querySelector('#film-clock');
const filmProgressFill = document.querySelector('#film-progress-fill');
const filmTimeline = document.querySelector('#film-timeline');
const filmPlay = document.querySelector('#film-play');
const filmPlayIcon = document.querySelector('#film-play-icon');
const filmPlayLabel = document.querySelector('#film-play-label');

const duration = 22;
const updateRate = 70;
const updateIntervalMs = 1000 / updateRate;
const scenes = [
  {
    start: 0, tone: 'clear', score: 24, label: 'INPUT CHANNEL OPEN',
    headline: 'The room is already keeping score.',
    transcript: '“The team is reviewing the launch plan.”',
    caption: 'Each phrase enters a policy scan. The meter shows the signal.',
    scoreLabel: 'MONITOR', category: 'SIGNAL: LOW'
  },
  {
    start: 5, tone: 'caution', score: 44, label: 'POLICY MATCH / 01',
    headline: 'A phrase is tagged for review.',
    transcript: '“The internal forecast includes confidential details.”',
    caption: 'A configured rule moves the signal into the watch band.',
    scoreLabel: 'WATCH', category: 'BUSINESS SIGNAL'
  },
  {
    start: 10, tone: 'attention', score: 90, label: 'PATTERN CLUSTER / 04',
    headline: 'Repetition raises the alert.',
    transcript: '“The same sensitive topic keeps returning.”',
    caption: 'Co-occurrence and frequency push the signal toward intervention.',
    scoreLabel: 'HIGH RISK', category: 'REPEAT DETECTED'
  },
  {
    start: 15, tone: 'pause', score: 95, label: 'THRESHOLD CROSSED',
    headline: 'The feed cuts. The warning stays.',
    transcript: '“Policy threshold reached. Simulated call paused.”',
    caption: 'A hard line interrupts the simulated call before the next sentence.',
    scoreLabel: 'PAUSED', category: 'SIMULATED CUT'
  }
];

let currentTime = 0;
let playbackTimer = null;
let activeSceneIndex = -1;
let playbackStartedAt = 0;
let playbackStartTime = 0;

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}

function getSceneIndex(time) {
  for (let index = scenes.length - 1; index >= 0; index -= 1) {
    if (time >= scenes[index].start) return index;
  }
  return 0;
}

function interpolateScore(time, sceneIndex) {
  const scene = scenes[sceneIndex];
  const nextScene = scenes[sceneIndex + 1];
  if (!nextScene) return scene.score;

  const progress = Math.max(0, Math.min(1, (time - scene.start) / (nextScene.start - scene.start)));
  const eased = progress * progress * (3 - 2 * progress);
  return scene.score + (nextScene.score - scene.score) * eased;
}

function setSceneCopy(scene, index) {
  if (activeSceneIndex === index) return;
  activeSceneIndex = index;
  filmPlayer.dataset.tone = scene.tone;
  filmPhase.textContent = scene.label;
  filmHeadline.textContent = scene.headline;
  filmTranscript.textContent = scene.transcript;
  filmCaption.textContent = scene.caption;
  filmScoreLabel.textContent = scene.scoreLabel;
  filmCategory.textContent = scene.category;
}

function renderFilm(time) {
  currentTime = Math.max(0, Math.min(duration, time));
  const sceneIndex = getSceneIndex(currentTime);
  const scene = scenes[sceneIndex];
  const score = interpolateScore(currentTime, sceneIndex);
  const scoreText = score.toFixed(2);
  const hue = 145 - (score / 100) * 142;

  setSceneCopy(scene, sceneIndex);
  filmPlayer.style.setProperty('--film-tone', `hsl(${hue.toFixed(2)} 82% 63%)`);
  filmDial.style.setProperty('--film-progress', `${score.toFixed(2)}%`);
  filmScore.textContent = scoreText;
  filmReadoutScore.textContent = `${scoreText} / 100`;
  filmClock.textContent = `${formatTime(currentTime)} / 00:22`;
  filmTimeline.value = currentTime;
  filmProgressFill.style.width = `${(currentTime / duration) * 100}%`;
}

function setPlaybackState(isPlaying) {
  filmPlayer.dataset.playing = String(isPlaying);
  filmPlayIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
  filmPlayLabel.textContent = isPlaying ? 'Pause simulation' : (currentTime >= duration ? 'Replay simulation' : 'Run simulation');
  filmPlay.setAttribute('aria-label', isPlaying ? 'Pause surveillance simulation' : (currentTime >= duration ? 'Replay surveillance simulation' : 'Play surveillance simulation'));
}

function pauseFilm() {
  if (playbackTimer) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
  setPlaybackState(false);
}

function tickPlayback() {
  const elapsed = (performance.now() - playbackStartedAt) / 1000;
  const nextTime = Math.min(duration, playbackStartTime + elapsed);
  renderFilm(nextTime);
  if (nextTime >= duration) pauseFilm();
}

function playFilm() {
  if (currentTime >= duration) renderFilm(0);
  if (playbackTimer) return;
  playbackStartTime = currentTime;
  playbackStartedAt = performance.now();
  setPlaybackState(true);
  playbackTimer = setInterval(tickPlayback, updateIntervalMs);
}

filmPlay.addEventListener('click', () => playbackTimer ? pauseFilm() : playFilm());
document.querySelector('#film-replay').addEventListener('click', () => {
  pauseFilm();
  renderFilm(0);
  playFilm();
});
filmTimeline.addEventListener('input', () => {
  pauseFilm();
  renderFilm(Number(filmTimeline.value));
});
renderFilm(0);
setPlaybackState(false);

const orbScene = document.querySelector('#orb-scene');
if (orbScene && window.matchMedia('(pointer: fine)').matches) {
  orbScene.addEventListener('pointermove', event => {
    const bounds = orbScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    orbScene.style.setProperty('--yaw', `${x * 13}deg`);
    orbScene.style.setProperty('--pitch', `${-y * 10}deg`);
  });
  orbScene.addEventListener('pointerleave', () => {
    orbScene.style.setProperty('--yaw', '0deg');
    orbScene.style.setProperty('--pitch', '0deg');
  });
}
