gsap.registerPlugin(TextPlugin);

// --- 1. FUNDO DE PARTÍCULAS CONECTADAS ---
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
const avatar = document.getElementById("avatar-wrapper");
const rect = avatar.getBoundingClientRect();
const centerX = window.innerWidth / 2 - (rect.left + rect.width / 2);
const centerY = window.innerHeight / 2 - (rect.top + rect.height / 2);
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.radius = Math.random() * 1.8 + 0.8;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.5)";
    ctx.fill();
  }
}

for (let i = 0; i < 65; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.15 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// --- 2. ANIMAÇÃO DE BOOT ESTILO DIGIMON ---
let tl;
let ringSpin;

function playIntro() {
  if (tl) tl.kill();
  if (ringSpin) ringSpin.kill();

  gsap.set("#boot-screen", { display: "flex", opacity: 1, scale: 1 });
  gsap.set("#typed-text", { text: "" });
  gsap.set("#flash-overlay", { opacity: 0, scale: 0.8 });
  gsap.set("#blue-glow-overlay", { opacity: 0 });
  gsap.set(".reveal-item", { opacity: 0, y: 25, scale: 0.96, filter: "blur(6px)" });
  gsap.set(".reveal-text", { opacity: 0, y: 12 });
  gsap.set("#ring", { opacity: 0, scale: 0.5, rotation: 0 });

  // Centraliza a foto na tela para o zoom out inicial
  const avatar = document.getElementById("avatar-wrapper");
  const rect = avatar.getBoundingClientRect();
  const centerX = window.innerWidth / 2 - (rect.left + rect.width / 2);
  const centerY = window.innerHeight / 2 - (rect.top + rect.height / 2);

  gsap.set("#avatar-wrapper", {
    x: centerX,
    y: centerY,
    scale: 1.25,
    opacity: 0
  });

  tl = gsap.timeline();

  tl.to("#typed-text", {
    duration: 1.9,
    text: "> SYSTEM_BOOTING...",
    ease: "none"
  })
  .to("#flash-overlay", {
    opacity: 0.85,
    scale: 1.15,
    duration: 0.06,
    ease: "power2.out"
  }, "+=0.25")
  .to("#boot-screen", {
    opacity: 0,
    duration: 0.28,
    onComplete: () => gsap.set("#boot-screen", { display: "none" })
  }, "<")
  .to("#flash-overlay", {
    opacity: 0,
    duration: 0.55,
    ease: "power2.out"
  })
  .to("#blue-glow-overlay", {
    opacity: 1,
    duration: 0.4
  }, "<")
  .to("#avatar-wrapper", {
    opacity: 1,
    duration: 0.25
  }, "<")
  .to("#ring", {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    ease: "back.out(1.7)"
  }, "<")
  .to("#avatar-wrapper", {
    x: 0,
    y: 0,
    scale: 1,
    duration: 0.85,
    ease: "expo.inOut",
    clearProps: "transform"
  }, "+=0.25")
  .to("#blue-glow-overlay", {
    opacity: 0,
    duration: 0.7
  }, "<")
  .to(".reveal-text", {
    opacity: 1,
    y: 0,
    duration: 0.45,
    stagger: 0.1,
    ease: "power2.out"
  }, "-=0.3")
  .to(".reveal-item", {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    duration: 0.6,
    stagger: 0.12,
    ease: "power3.out"
  }, "-=0.25");

  // Rotação contínua do anel pontilhado
  ringSpin = gsap.to("#ring", {
    rotation: 360,
    duration: 18,
    repeat: -1,
    ease: "none"
  });
}

// --- 3. FUNÇÃO DE COPIAR E-MAIL ---
function copyEmail() {
  const email = "onlyworkchen@gmail.com"; // <-- Troque pelo seu e-mail real
  navigator.clipboard.writeText(email);

  const title = document.getElementById("email-title");
  const cmd = document.getElementById("email-cmd");

  title.textContent = "E-mail Copiado!";
  title.style.color = "#38bdf8";
  cmd.textContent = email;
  cmd.style.color = "#38bdf8";

  setTimeout(() => {
    title.textContent = "E-mail";
    title.style.color = "";
    cmd.textContent = "clique para copiar...";
    cmd.style.color = "";
  }, 2500);
}

window.addEventListener("DOMContentLoaded", playIntro);

function toggleCerts() {
    const extra = document.getElementById("extra-certs");
    const btn = document.getElementById("toggle-certs-btn");

    extra.classList.toggle("open");

    if (extra.classList.contains("open")) {
        btn.textContent = "[ - recolher_certificados ]";
    } else {
        btn.textContent = "[ + expandir_todos_certificados ]";
    }
}