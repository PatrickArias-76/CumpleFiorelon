const balloon = document.getElementById('balloon');
const photoContainer = document.getElementById('photoContainer');
const photo = document.getElementById('photo');
const btnXD = document.getElementById('btnXD');
const confettiEmojis = ["🎉","🎊","🎈","🎂","🧁","🎁","✨","🥳","🍰"];

balloon.addEventListener('click', ()=>{
  balloon.classList.add('pop');
  setTimeout(()=>{
    photoContainer.style.display = 'flex';
    photoContainer.classList.add('show');
    btnXD.classList.add('show');
  },400);

  // Lluvia de emojis alrededor de la imagen
  const interval = setInterval(()=>{
    const rect = photo.getBoundingClientRect();
    const e = document.createElement('div');
    e.className='emoji';
    e.textContent = confettiEmojis[Math.floor(Math.random()*confettiEmojis.length)];
    const size = 24+Math.random()*20;
    e.style.fontSize = size+'px';
    e.style.left = rect.left + Math.random()*rect.width + 'px';
    e.style.top = rect.top + Math.random()*rect.height + 'px';
    document.body.appendChild(e);
    let top = parseFloat(e.style.top);
    const speed = 1 + Math.random()*3;
    const rotSpeed = (Math.random()*4-2);
    (function fall(){
      top += speed;
      if(top>window.innerHeight){ e.remove(); return;}
      e.style.top = top+'px';
      e.style.transform = `rotate(${top*rotSpeed}deg)`;
      requestAnimationFrame(fall);
    })();
  },60);
});
env.addEventListener('click', ()=>{
  if(i === correct){
    // Sobre correcto: redirige a otra página
    window.location.href = 'felicitacion.html';  // <-- aquí redirige
  } else {
    const msg = messagesTroll[i % messagesTroll.length];
    showTrollMessage(msg);
  }
});
