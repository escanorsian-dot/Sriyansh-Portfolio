

/* =========================
   🔐 LOCK SYSTEM
========================= */

const PASS = "0000";
const EXPIRY = 2 * 60 * 60 * 1000; // 2 hours

function unlock(){
  const input = document.getElementById("pass");
  if(!input) return;

  const val = input.value;

  if(val === PASS){
    localStorage.setItem("unlockTime", Date.now());
    window.location.href = "panel.html";
  } else {
    alert("Wrong passcode");
  }
}

/* =========================
   🔁 AUTO UNLOCK CHECK
========================= */

(function(){
  const unlockTime = localStorage.getItem("unlockTime");

  if(unlockTime && Date.now() - unlockTime < EXPIRY){
    if(window.location.pathname.includes("lock.html")){
      window.location.href = "panel.html";
    }
  }
})();

/* =========================
   🌀 ORBIT SYSTEM (SAFE)
========================= */

const center = document.getElementById('center');
const orbit = document.getElementById('orbit');

if(center && orbit){

  let timeout;

  center.addEventListener('mouseenter', ()=>{
    clearTimeout(timeout);
    orbit.classList.add('show','rotate');
  });

  orbit.addEventListener('mouseenter', ()=>{
    clearTimeout(timeout);
  });

  center.addEventListener('mouseleave', ()=>{
    timeout = setTimeout(()=>{
      orbit.classList.remove('show','rotate');
    }, 1000);
  });

  orbit.addEventListener('mouseleave', ()=>{
    timeout = setTimeout(()=>{
      orbit.classList.remove('show','rotate');
    }, 1000);
  });

}

/* =========================
   🧠 CARD DATA SYSTEM
========================= */

const cardData = {
  c1: "<h2>Instagram</h2><p>@yourhandle</p>",
  c2: "<h2>Skills</h2><p>Web Development, AI, UI Design</p>",
  c3: "<h2>Certificates</h2><p>5+ Certifications</p>",
  c4: "<h2>Contact</h2><p>+91 XXXXXXXX</p>"
};

/* =========================
   📂 OPEN CARD
========================= */

function openCard(card){
  const expanded = document.getElementById("expanded");
  const content = document.getElementById("expandedContent");

  if(!expanded || !content) return;

  expanded.classList.add("active");

  for(let key in cardData){
    if(card.classList.contains(key)){
      content.innerHTML = cardData[key];
    }
  }
}

/* =========================
   ❌ CLOSE CARD
========================= */

function closeCard(){
  const expanded = document.getElementById("expanded");
  if(expanded){
    expanded.classList.remove("active");
  }
}

/* =========================
   ⌨️ ESC KEY CLOSE
========================= */

document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape"){
    closeCard();
  }
});

function rippleEffect(){

  const displacement = document.querySelector("feDisplacementMap");

  let strength = 0;

  const animate = () => {
    strength += 2;

    displacement.setAttribute("scale", strength);

    if(strength < 60){
      requestAnimationFrame(animate);
    } else {
      // RETURN TO NORMAL
      let back = strength;

      const reverse = () => {
        back -= 3;
        displacement.setAttribute("scale", back);

        if(back > 0){
          requestAnimationFrame(reverse);
        }
      };

      reverse();
    }
  };

  animate();
}
