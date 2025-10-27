document.getElementById("startbutton").addEventListener("click", () => {
    location.href = "game.html";
});

const circle = document.getElementById("circle")
const shadow = document.getElementById("shadow")
const timer = document.getElementById("timer")
const startgame = document.getElementById("startgame")

let time = 30
let miss = 0
let dragging = false
let countdown = null

function newShadow() {
  shadow.style.left = Math.random() * 400 + "px"
  shadow.style.top = Math.random() * 750 + "px"
  miss = 0
}

function enableDrag() {
  circle.addEventListener('touchstart', e => {
    dragging = true
    e.preventDefault()
  }, {passive: false})

  circle.addEventListener('touchmove', e => {
    if (!dragging) return
    const touch = e.touches[0]
    circle.style.left = touch.pageX - 25 + "px"
    circle.style.top = touch.pageY - 25 + "px"

    let dx = Math.abs(circle.offsetLeft - target.offsetLeft)
    let dy = Math.abs(circle.offsetTop - target.offsetTop)

    if (dx < 40 && dy < 40) newTarget()
    else miss++

    if (miss > 80) location.href = "gameover.html"
    e.preventDefault()
  }, {passive: false})

  circle.addEventListener('touchend', e => {
    dragging = false
    e.preventDefault()
  }, {passive: false})
}

function startGame() {
  startgame.style.display = "none"
  newTarget() 
  enableDrag()                      

  countdown = setInterval(() => {
    time--
    timer.innerText = time
    if (time <= 0) {
      clearInterval(countdown)
      location.href = "win.html"
    }
  }, 1000)
}

startgame.addEventListener('click', startGame)
