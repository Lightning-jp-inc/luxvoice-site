const video = document.querySelector("video")
const play = document.querySelector("#play")
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
play.hidden = false
function label() {
  play.textContent = video.paused ? "▶　映像を再生" : "Ⅱ　映像を停止"
}
video.addEventListener("play",label)
video.addEventListener("pause",label)
video.addEventListener("error",()=>{play.hidden=true})
play.onclick = () => video.paused ? video.play().catch(label) : video.pause()
if (!reduced.matches) video.play().catch(label)
const samples = [
  ["明日の打ち合わせ、えっと、10時、じゃなくて11時からでお願いします","明日の打ち合わせは、11時からでお願いします。"],
  ["資料ありがとうございます、あの、確認して今日の夕方までにお返事します","資料ありがとうございます。\n確認して、今日の夕方までにお返事します。"],
  ["明日やること、会場の予約と、案内状の確認、あと資料の印刷","明日やること\n・会場の予約\n・案内状の確認\n・資料の印刷"]
]
let current = 0
let timer
const said = document.querySelector("#said")
const result = document.querySelector("#result")
const run = document.querySelector("#run")
const keys = document.querySelector("#keys")
const buttons = document.querySelectorAll(".examples button")
function showSample(index, replay) {
  clearTimeout(timer)
  current = index
  const [voice, text] = samples[index]
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)))
  said.textContent = "「"+voice+"」"
  result.textContent = replay ? voice : text
  keys.src = replay ? "media/recording.png" : "media/keyboard.png"
  run.textContent = replay ? "整形後を見る →" : "▶　整形の例を再生"
  if (replay) timer = setTimeout(()=>showSample(index,false),2400)
}
buttons.forEach((button,index)=>{ button.onclick=()=>showSample(index,false) })
run.onclick=()=>showSample(current,result.textContent!==samples[current][0])
