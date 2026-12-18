// 1. Жижиг зураг дээр дарахад том дүрсийг солих
const video = document.querySelector("video")
const photo = document.querySelector("#photo")
const still = document.querySelector("#still")
const gallery = document.querySelectorAll("#gallery button")
const dialog = document.querySelector("dialog")

gallery.forEach((button, index) => {
  button.onclick = () => {
    video.pause()
    video.hidden = index !== 0
    photo.hidden = index === 0
    const image = button.querySelector("img")
    still.src = image.src
    still.alt = image.alt
    gallery.forEach(item => item.setAttribute("aria-pressed", "false"))
    button.setAttribute("aria-pressed", "true")
  }
})

photo.onclick = () => {
  dialog.querySelector("img").src = still.src
  dialog.showModal()
}
dialog.onclick = () => dialog.close()
document.querySelector('a[href="#keys"]').onclick = () => {
  document.querySelector("#keys").open = true
}

// 2. Линк болон санал хуулах
async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text)
    const label = button.textContent
    button.textContent = "IG шинэ tab дээр нээгдлээ✓"
    button.disabled = true
    setTimeout(() => {
      button.textContent = label
      button.disabled = false
    }, 2000)
  } catch {
    prompt("Энэ бичвэрийг хуулна уу", text)
  }
}

const share = document.querySelector("#share")
share.onclick = () => copyText("https://noirturuu67.github.io/ragebaiting-lhma-play/", share)

// 3. Формын утгуудыг нэг бичвэр болгох
const form = document.querySelector("#survey")
const copy = document.querySelector("#copy")

function feedback() {
  const data = new FormData(form)
  return "Сайжруулах зүйл — " + data.get("topic") +
         "\nШинэ түвшин — " + data.get("level") +
         "\nСанал — " + data.get("idea")
}

copy.onclick = () => {
  window.open("https://www.instagram.com/unlimited_turuu/", "_blank", "noopener")
}

// 4. GitHub дээр ноорог нээнэ. Хэрэглэгч өөрөө нийтэлнэ.
form.onsubmit = event => {
  event.preventDefault()
  const url = new URL("https://github.com/NoirTuruu67/ragebaiting-lhma-play/issues/new")
  url.searchParams.set("title", "Тоглогчийн санал — " + form.elements.topic.value)
  url.searchParams.set("body", feedback())
  window.open(url.href, "_blank", "noopener")
}
