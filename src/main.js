document.getElementById("startbutton").addEventListener("click", () => {
    location.href = "game.html";
});

const circle = document.getElementById("circle")
const shadow = document.getElementById("shadow")
const timer = document.getElementById("timer")
const startgame = document.getElementById("startgame")
const container = document.querySelector(".container")

let time = 30, miss = 0, dragging = false, countdown = null

startgame.onclick = () => {
  startgame.style.display = "none"

  shadow.style.left = Math.random() * 400 + "px"
  shadow.style.top = Math.random() * 750 + "px"

  circle.ontouchstart = () => dragging = true
  circle.ontouchmove = e => {
    if (!dragging) return
    const t = e.touches[0]
    const rect = container.getBoundingClientRect()
    circle.style.left = t.clientX - rect.left - 25 + "px"
    circle.style.top = t.clientY - rect.top - 25 + "px"

    let dx = Math.abs(circle.offsetLeft - shadow.offsetLeft)
    let dy = Math.abs(circle.offsetTop - shadow.offsetTop)
    if (dx < 40 && dy < 40) {
      shadow.style.left = Math.random() * 400 + "px"
      shadow.style.top = Math.random() * 750 + "px"
      miss = 0
    } else miss++
    if (miss > 80) location.href = "gameover.html"
    e.preventDefault()
  }
  circle.ontouchend = () => dragging = false

  countdown = setInterval(() => {
    time--
    timer.innerText = time
    if (time <= 0) location.href = "win.html"
  }, 1000)
}
