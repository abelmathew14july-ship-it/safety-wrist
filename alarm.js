let audioContext;
let alarmInterval;

export function unlockAudio() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    audioContext = audioContext || new AudioCtor();
    if (audioContext.state === "suspended") audioContext.resume();
    return true;
  } catch {
    return false;
  }
}

export function playAlarmSound() {
  if (alarmInterval) return true;
  if (!unlockAudio()) return false;

  alarmInterval = setInterval(() => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gainNode.gain.value = 0.25;

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.3);
  }, 800);

  return true;
}

export function stopAlarmSound() {
  clearInterval(alarmInterval);
  alarmInterval = null;
}

export function startVibration() {
  if ("vibrate" in navigator) {
    navigator.vibrate([250, 120, 250, 400]);
    return true;
  }
  return false;
}

export function stopVibration() {
  if ("vibrate" in navigator) navigator.vibrate(0);
}
