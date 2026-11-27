
const photos = [
  "foto1.jpg",
  "foto2.jpg",
  "foto3.jpg",
  "foto4.jpg",
  "foto5.jpg",
  "foto6.jpg",
  "foto7.jpg",
  "foto8.jpg",
  "foto9.jpg"
];

const container = document.getElementById("floatingPhotos");

function createFallingPhoto(index) {
  const img = document.createElement("img");

  img.src = photos[index % photos.length];
  img.className = "falling-photo";

  // Posizione casuale
  img.style.left = Math.random() * 95 + "%";

  // Dimensioni casuali
  const width = 65 + Math.random() * 100;
  const height = width * (1.05 + Math.random() * 0.25);

  img.style.width = width + "px";
  img.style.height = height + "px";

  // Inclinazione casuale
  img.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;

  // Velocità e partenza casuali
  img.style.animationDuration = (12 + Math.random() * 15) + "s";
  img.style.animationDelay = (-Math.random() * 25) + "s";

  container.appendChild(img);
}

photos.forEach((photo, index) => {
  createFallingPhoto(index);
});

// Accesso al calendario
document.getElementById("pinaButton")?.addEventListener("click", () => {
  openCalendar("Pina");
});

document.getElementById("pinoButton")?.addEventListener("click", () => {
  openCalendar("Pino");
});

function openCalendar(person) {
  sessionStorage.setItem("calendarioUtente", person);
  window.location.href = "calendario.html";
}