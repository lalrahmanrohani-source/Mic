const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusText = document.getElementById('statusText');
const statusPill = document.getElementById('statusPill');
const micRing = document.getElementById('micRing');
const volume = document.getElementById('volume');
const volumeValue = document.getElementById('volumeValue');

let stream = null;
let audioContext = null;
let gainNode = null;
let sourceNode = null;

function setStatus(label, message, active=false) {
  statusPill.textContent = label;
  statusText.textContent = message;
  micRing.classList.toggle('active', active);
}
function setVolume() {
  const value = Number(volume.value);
  volumeValue.textContent = value + '%';
  if (gainNode) gainNode.gain.setTargetAtTime(value / 100, audioContext.currentTime, 0.025);
}
volume.addEventListener('input', setVolume);

async function startListening() {
  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus('NOT SUPPORTED', 'Open this app using HTTPS in Chrome on Android.');
    return;
  }
  try {
    startBtn.disabled = true;
    setStatus('CONNECTING', 'Requesting microphone permission…');
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      },
      video: false
    });

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
    if (audioContext.state === 'suspended') await audioContext.resume();

    sourceNode = audioContext.createMediaStreamSource(stream);
    gainNode = audioContext.createGain();
    gainNode.gain.value = Number(volume.value) / 100;
    sourceNode.connect(gainNode);
    gainNode.connect(audioContext.destination);

    startBtn.disabled = true;
    stopBtn.disabled = false;
    setStatus('LIVE', 'Microphone is live. Audio is playing through your phone’s selected output.', true);
  } catch (error) {
    console.error(error);
    stopEverything();
    let message = 'Could not start the microphone. Check permission and try again.';
    if (error.name === 'NotAllowedError') message = 'Microphone permission was denied. Allow it in Chrome site settings.';
    if (error.name === 'NotFoundError') message = 'No microphone was found on this device.';
    if (error.name === 'NotReadableError') message = 'The microphone may be in use by another app. Close that app and retry.';
    setStatus('ERROR', message);
  }
}
function stopEverything() {
  if (sourceNode) { try { sourceNode.disconnect(); } catch(e) {} sourceNode = null; }
  if (gainNode) { try { gainNode.disconnect(); } catch(e) {} gainNode = null; }
  if (stream) { stream.getTracks().forEach(track => track.stop()); stream = null; }
  if (audioContext) { audioContext.close().catch(()=>{}); audioContext = null; }
  startBtn.disabled = false;
  stopBtn.disabled = true;
  micRing.classList.remove('active');
}
startBtn.addEventListener('click', startListening);
stopBtn.addEventListener('click', () => {
  stopEverything();
  setStatus('STOPPED', 'Microphone stopped. Your voice was not recorded.');
});
window.addEventListener('pagehide', stopEverything);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}