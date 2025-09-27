// utils/voice.js (optional helper file)
export function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1;      // Speed
    utterance.pitch = 1;     // Pitch
    window.speechSynthesis.speak(utterance);
  } else {
    console.log('Speech Synthesis not supported in this browser.');
  }
}
