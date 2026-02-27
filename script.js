var play = document.querySelector('h3')
var forward = document.querySelector('#icn3')
var backward = document.querySelector('.icn1')

var images = [
  document.querySelector('.img1'),
  document.querySelector('.img2'),
  document.querySelector('.img3'),
  document.querySelector('.img4'),
  document.querySelector('.img5')
]

var audios = [
  new Audio('./Haledil.mp3'),
  new Audio('./dil.mp3'),
  new Audio('./tuhi.mp3'),
  new Audio('./kaho.mp3'),
  new Audio('./haan.mp3')
]

var currentIndex = 0
var isPlaying = false
function loadSong(index) {
  images.forEach(img => img.style.display = 'none')

  audios.forEach(a => {
    a.pause()
    a.currentTime = 0
  })

  images[index].style.display = 'block'

  if (isPlaying) {
    audios[index].play()
  }
}
play.addEventListener('click', function () {
  if (!isPlaying) {
    audios[currentIndex].play()
    play.innerHTML = '<i class="ri-pause-line"></i>'
    isPlaying = true
  } else {
    audios[currentIndex].pause()
    play.innerHTML = '<i class="ri-play-line"></i>'
    isPlaying = false
  }
})
forward.addEventListener('click', function () {
  currentIndex = (currentIndex + 1) % audios.length
  loadSong(currentIndex)
})
backward.addEventListener('click', function () {
  currentIndex = (currentIndex - 1 + audios.length) % audios.length
  loadSong(currentIndex)
})