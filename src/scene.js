const traffic = document.querySelector("#traffic");
const colors = ["#d34f35","#e2b34b","#477d8d","#e8e0ce","#527b52"];
const cars = Array.from({length:34}, (_,i) => {
  const el = document.createElement("div");
  el.className = "car" + (i % 11 === 0 ? " bus" : "");
  el.style.background = colors[i % colors.length];
  traffic.appendChild(el);
  return {el, lane:i%3, offset:i/34};
});
const captions = [
  "Pagi datang. Jalanan mulai dipenuhi kendaraan.",
  "Arus kendaraan bertemu di persimpangan.",
  "Perjalanan yang singkat bisa terasa semakin lama.",
  "Transportasi umum dan konektivitas menjadi bagian dari solusi."
];
window.renderAt = (seconds, duration) => {
  const t = Math.max(0, Math.min(1, seconds / duration));
  cars.forEach((car, i) => {
    const phase = (t * 1.8 + car.offset) % 1;
    const x = car.lane === 0 ? phase * 1380 : car.lane === 1 ? 690 : phase * 1380;
    const y = car.lane === 0 ? 555 : car.lane === 1 ? phase * 1110 : 830;
    car.el.style.left = x + "px";
    car.el.style.top = y + "px";
    car.el.style.transform = car.lane === 1 ? "translate(-50%,-50%) rotate(90deg)" : "translate(-50%,-50%)";
  });
  const index = Math.min(captions.length - 1, Math.floor(t * captions.length));
  document.querySelector("#caption").textContent = captions[index];
  document.querySelector("#clock").textContent = t < .78 ? "×24 TIME-LAPSE" : "×1 REAL TIME";
  document.querySelector("#progress").style.width = (t * 100) + "%";
  document.querySelector(".city").style.transform = `perspective(1100px) rotateX(53deg) rotateZ(-8deg) scale(${1.08 + t*.08}) translateY(${-t*24}px)`;
};
