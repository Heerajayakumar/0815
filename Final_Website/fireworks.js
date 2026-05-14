setInterval(() => {
  let fire = document.createElement("div");
  fire.innerHTML = "🎆";
  fire.style.position = "absolute";
  fire.style.left = Math.random()*100 + "vw";
  fire.style.top = Math.random()*100 + "vh";
  fire.style.fontSize = "30px";

  document.body.appendChild(fire);

  setTimeout(()=> fire.remove(), 1000);
}, 300);