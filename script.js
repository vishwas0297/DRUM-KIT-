// Map keys to audio file paths (replace URLs with your sounds)
const drumSounds = {
  w: 'sounds/crash.mp3',
  a: 'sounds/kick-bass.mp3',
  s: 'sounds/snare.mp3',
  d: 'sounds/tom-1.mp3',
  j: 'sounds/tom-2.mp3',
  k: 'sounds/tom-3.mp3',
  l: 'sounds/tom-4.mp3'
};

// Play sound function
function playSound(key) {
  if (drumSounds[key]) {
    const audio = new Audio(drumSounds[key]);
    audio.play();
  }
}

// Button click handler
document.querySelectorAll('.drum').forEach((button) => {
  button.addEventListener('click', () => {
    playSound(button.id);
    animateButton(button.id);
  });
});

// Keydown handler
document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (drumSounds[key]) {
    playSound(key);
    animateButton(key);
  }
});

function animateButton(key) {
  const btn = document.getElementById(key);
  if (btn) {
    btn.classList.add('playing');
    setTimeout(() => btn.classList.remove('playing'), 150);
  }
}
