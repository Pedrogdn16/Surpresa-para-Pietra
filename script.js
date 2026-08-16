const screens = document.querySelectorAll(".screen");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const typed = document.getElementById("typedText");

function showScreen(id){
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({top:0, behavior:"smooth"});
  if(id === "surprise") typeMessage();
}

document.querySelectorAll("[data-screen]").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.screen));
});

document.getElementById("homeBtn").addEventListener("click", () => showScreen("home"));

musicBtn.addEventListener("click", async () => {
  try {
    if(music.paused){
      await music.play();
      musicBtn.textContent = "❚❚";
      musicBtn.setAttribute("aria-label","Pausar música");
    }else{
      music.pause();
      musicBtn.textContent = "♫";
      musicBtn.setAttribute("aria-label","Ativar música");
    }
  }catch(e){
    alert("Coloque seu arquivo de música em assets/musica.mp3 para usar este botão.");
  }
});

function typeMessage(){
  const message = "Se eu pudesse colocar em uma página tudo o que cada momento significou, provavelmente este site ficaria enorme. Então deixei apenas uma pequena parte aqui. O resto fica nas memórias que ainda vamos criar. ♡";
  typed.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    typed.textContent += message[i++];
    if(i >= message.length) clearInterval(timer);
  }, 28);
}

document.getElementById("confettiBtn").addEventListener("click", () => {
  for(let i=0;i<28;i++){
    const el = document.createElement("span");
    el.textContent = ["♡","✿","✦","♥"][Math.floor(Math.random()*4)];
    el.style.position="fixed";
    el.style.left=(45+Math.random()*10)+"%";
    el.style.top="48%";
    el.style.fontSize=(14+Math.random()*22)+"px";
    el.style.color="var(--accent-dark)";
    el.style.pointerEvents="none";
    el.style.zIndex="50";
    document.body.appendChild(el);

    const x=(Math.random()-.5)*500;
    const y=(Math.random()-.5)*500;
    el.animate([
      {transform:"translate(0,0) scale(.5)",opacity:1},
      {transform:`translate(${x}px,${y}px) rotate(${Math.random()*600-300}deg) scale(1)`,opacity:0}
    ],{duration:900+Math.random()*700,easing:"cubic-bezier(.2,.8,.2,1)"})
    .onfinish=()=>el.remove();
  }
});

document.querySelectorAll("input[data-photo]").forEach(input => {
  input.addEventListener("change", e => {
    const file = e.target.files[0];
    if(!file) return;
    const card = e.target.closest(".photo-card");
    const img = card.querySelector("img");
    img.src = URL.createObjectURL(file);
    img.style.display = "block";
    card.classList.remove("empty");
  });
});

const petals = document.querySelector(".petals");
function makePetal(){
  const p=document.createElement("span");
  p.className="petal";
  p.textContent=Math.random()>.5?"✿":"♡";
  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=(7+Math.random()*7)+"s";
  p.style.fontSize=(10+Math.random()*12)+"px";
  petals.appendChild(p);
  setTimeout(()=>p.remove(),15000);
}
setInterval(makePetal,900);
