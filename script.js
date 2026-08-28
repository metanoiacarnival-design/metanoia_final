(() => {
"use strict";

const startOverlay = document.getElementById("startOverlay");
const startButton = document.getElementById("startButton");
const bibleStage = document.getElementById("bibleStage");
const bibleButton = document.getElementById("bibleButton");
const planesLayer = document.getElementById("planesLayer");
const music = document.getElementById("music");

let started = false;
let bibleOpened = false;

async function safePlayMusic(){
  music.volume = 1;
  try{ await music.play(); }catch{}
}

startButton.addEventListener("click", async () => {
  if(started) return;
  started = true;

  safePlayMusic();
  startOverlay.classList.add("hide");
  planesLayer.classList.add("show");
  bibleStage.classList.add("arrived");
});

function openBible(){
  if(bibleOpened || !started || !bibleStage.classList.contains("arrived")) return;
  bibleOpened = true;

  bibleStage.classList.add("opened");
  bibleButton.classList.add("opening");
  bibleButton.style.pointerEvents = "none";

  setTimeout(() => {
    bibleStage.classList.add("light");
    planesLayer.classList.add("quiet");

    setTimeout(() => {
      bibleStage.classList.add("verse");
    }, 260);
  }, 620);
}

bibleButton.addEventListener("click", openBible);

music.addEventListener("ended", () => {
  if(!started) return;
  music.currentTime = 0;
  music.play().catch(()=>{});
});

document.addEventListener("visibilitychange", () => {
  if(!document.hidden && started && music.paused){
    music.play().catch(()=>{});
  }
});
})();
