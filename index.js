const fonts = [
  "'JetBrains Mono', monospace",
  "'Courier New', monospace",
  "'IBM Plex Mono', monospace"
];

let fontIndex = 0;

function cycleFont() {
  fontIndex = (fontIndex + 1) % fonts.length;
  const nameTitle = document.getElementById("nameTitle");
  if (nameTitle) {
    nameTitle.style.fontFamily = fonts[fontIndex];
  }
} 