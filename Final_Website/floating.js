setInterval(() => {
  let heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = "20px";
  heart.style.animation = "floatUp 5s linear";

  document.body.appendChild(heart);

  setTimeout(()=> heart.remove(), 5000);
}, 500);

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  to { transform: translateY(-120vh); }
}`;
document.head.appendChild(style);