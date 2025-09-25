// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Candy, She's sweet like candy in my vein", time: 28 },
  { text: "Baby, I'm dying for another taste", time: 36 },
  { text: "And every night my mind is running around her", time: 43 },
  { text: "Thunder's getting louder and louder", time: 49 },
  { text: "Baby, you're like lightning in a bottle", time: 53 },
  { text: "I can't let you go now that I got it", time: 57 },
  { text: "And all I need is to be struck", time: 60 },
  { text: "By your... ELECTRIC LOVE!!!", time: 67 },
  { text: "Baby, your Electric Love", time: 76 },
  { text: "ELECTRIC LOVE!!!", time: 80 },
  { text: "Drown me", time: 84 },
  { text: "You make my heart beat like the rain", time: 87 },
  { text: "Surround me", time: 93 },
  { text: "Hold me deep beneath your waves", time: 96 },
  { text: "And every night my mind is running around her", time: 102 },
  { text: "Thunder's getting louder and louder and louder", time: 107 },
  { text: "Baby, you're like lightning in a bottle", time: 110 },
  { text: "I can't let you go now that I got it", time: 115 },
  { text: "And all I need is to be struck", time: 118 },
  { text: "By your, ELECTRIC LOVE!!!", time: 125 },
  { text: "Baby, your Electric Love", time: 134 },
  { text: "ELECTRIC LOVE", time: 139 },
  { text: "Tal vez no sean flores reales...", time: 144 },
  { text: "Más bien son virtuales", time: 148 },
  { text: "Aunque...", time: 152 },
  { text: "Espero te gusten", time: 156 },
  { text: "TE AMO MIGDALIA", time: 160 },
  { text: "Eres el amor de mi vida", time: 164 },
  { text: "Y tambíen mi AMOR ELÉCTRICO", time: 168 },
  { text: "Vieja sonsa... tan bruta pero", time: 172 },
  { text: "Tan preciosa JSJSJSJS", time: 176 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 4000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);