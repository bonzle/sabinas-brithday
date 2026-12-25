const cardData = {
  reasons: [
    {
      front: "reason numba one",
      back: "Janan saysss...\"U always make other ppl feel noticed and really listen to what they have to say\""
    },
    {
      front: "reason numba two",
      back: "Aitha Arvathi says...“CAUSE ITS YOUR BIRTHDAY AND WE LOVE YOU HAVE A SUPER SWEET 16 SABINA”"
    },
    { front: "reason numba three", back: "Tr. Mumina says...\"I’m glad to have the opportunity to get to know you since you were 12, 13, 14, 15 and now 16! You’re really fun to listen to especially when you get really excited about crochet or some other random fact or life lessons. May Allah allow you to use your pure soul to do greater things than you ever imagined!\"" },
    { front: "reason numba four", back: "Omina says...\"Hi Sabina, love you!\" and \"You have the sweetest smile in a room\"" }
  ]
};

const flipGrid = document.getElementById("flip-grid");
if (flipGrid) {
  cardData.reasons.forEach((item) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">${item.front}</div>
        <div class="flip-back">${item.back}</div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    flipGrid.appendChild(card);
  });
}

var canvas = document.getElementById("confetti-canvas");
var ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchConfetti(count = 100) {
  if (!canvas || !ctx) return;
  const colors = ["#ff5d8f", "#ffd166", "#72efdd", "#8338ec", "#ff9f1c"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 40,
      w: 8 + Math.random() * 6,
      h: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }
}

function animateConfetti() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.y < canvas.height + 20);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// Open gift box
const openGift = document.getElementById("open-gift");
if (openGift) {
  openGift.addEventListener("click", () => {
    document.getElementById("landing")?.classList.add("hidden");
    document.getElementById("card")?.classList.remove("hidden");
    launchConfetti(140);
  });
}

// Blow out candles
const candles = document.querySelectorAll(".candle");
const surpriseImageBox = document.getElementById("surprise-image-box");
const cakeHint = document.getElementById("cake-hint");

candles.forEach((candle) => {
  candle.addEventListener("click", () => {
    candle.classList.add("out");
    const allOut = [...candles].every((c) => c.classList.contains("out"));
    if (allOut) {
      if (cakeHint) cakeHint.textContent = "you did it boom shakalaka";
      launchConfetti(120);

      // Show full-screen image + cake overlay
      if (surpriseImageBox) {
        surpriseImageBox.classList.remove("hidden");
        setTimeout(() => surpriseImageBox.classList.add("show"), 10);

        // Fade back out after 5 seconds (5000 ms)
        setTimeout(() => {
          surpriseImageBox.classList.remove("show");
          setTimeout(() => surpriseImageBox.classList.add("hidden"), 600);
        }, 1500);
      }
    }
  });
});
