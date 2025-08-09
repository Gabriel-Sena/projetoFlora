// Configurações
const BABY_DUE_DATE = new Date("2025-09-20T00:00:00").getTime()

const DAILY_PHRASES = [
  "Cada dia mais perto de conhecer o nosso milagre! 💕",
  "Flora está crescendo com muito amor! 🌸",
  "Nosso coração já bate por três! 💗",
  "O amor mais puro está chegando! ✨",
  "Flora, você já é muito amada! 🦋",
  "Preparando o ninho para nossa princesa! 👑",
  "Cada batidinha é uma declaração de amor! 💖",
  "Nossa família está quase completa! 🏠",
  "Flora, mal podemos esperar para te conhecer! 🌺",
  "O milagre da vida cresce a cada dia! 🌟",
]

const ICON_MAP = {
  heart: "fas fa-heart",
  baby: "fas fa-baby",
  stethoscope: "fas fa-stethoscope",
  camera: "fas fa-camera",
  gift: "fas fa-gift",
  calendar: "fas fa-calendar",
}

// Contador regressivo
function initCountdown() {
  updateCountdown()
  setInterval(updateCountdown, 1000)
  setDailyPhrase()
}

function updateCountdown() {
  const now = new Date().getTime()
  const difference = BABY_DUE_DATE - now

  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24))
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((difference % (1000 * 60)) / 1000)

    document.getElementById("days").textContent = days
    document.getElementById("hours").textContent = hours
    document.getElementById("minutes").textContent = minutes
    document.getElementById("seconds").textContent = seconds

    // Atualizar labels
    document.querySelector("#days").nextElementSibling.textContent = days === 1 ? "Dia" : "Dias"
    document.querySelector("#hours").nextElementSibling.textContent = hours === 1 ? "Hora" : "Horas"
    document.querySelector("#minutes").nextElementSibling.textContent = minutes === 1 ? "Minuto" : "Minutos"
    document.querySelector("#seconds").nextElementSibling.textContent = seconds === 1 ? "Segundo" : "Segundos"
  } else {
    document.getElementById("days").textContent = "0"
    document.getElementById("hours").textContent = "0"
    document.getElementById("minutes").textContent = "0"
    document.getElementById("seconds").textContent = "0"
  }
}

function setDailyPhrase() {
  const today = new Date().getDate()
  const phrase = DAILY_PHRASES[today % DAILY_PHRASES.length]
  const phraseElement = document.getElementById("dailyPhrase")
  if (phraseElement) {
    phraseElement.textContent = phrase
  }
}