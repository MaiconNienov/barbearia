gsap.registerPlugin(ScrollTrigger);

/* HERO */
gsap.from(".hero-content h1", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".hero-content p", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.3
});

gsap.from(".hero-buttons button", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  delay: 0.6
});

/* SERVIÇOS */
gsap.from(".card", {
  scrollTrigger: {
    trigger: ".services",
    start: "top 80%"
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2
});

/* SEÇÕES */
gsap.from(".about, .map", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%"
  },
  y: 40,
  opacity: 0,
  duration: 1
});

/* TEMA */
const toggleTheme = document.getElementById("toggleTheme");
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("light");
});
const btnAgendar = document.getElementById("btnAgendar");

btnAgendar.addEventListener("click", () => {
  const telefone = "5599999999999"; // SEU WHATSAPP COM DDI + DDD

  const mensagem = encodeURIComponent(
    "Olá! Gostaria de agendar um horário na Barbearia Premium 💈\n\n" +
    "Serviço: Corte Masculino\n" +
    "Data desejada: \n" +
    "Horário desejado: \n\n" +
    "Aguardo retorno. Obrigado!"
  );

  const url = `https://wa.me/${telefone}?text=${mensagem}`;
  window.open(url, "_blank");
});
/* MENU MOBILE */
const menuMobile = document.getElementById("menuMobile");
const nav = document.querySelector(".nav");

menuMobile.addEventListener("click", () => {
  nav.classList.toggle("active");
});

/* SCROLL SUAVE */
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    nav.classList.remove("active");

    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ANIMAÇÃO HEADER */
gsap.from(".header", {
  y: -80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});
/* FALLBACK VIDEO MOBILE */
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const video = document.querySelector(".hero-video");
const fallback = document.querySelector(".hero-fallback");

if (isMobile) {
  video.style.display = "none";
  fallback.style.display = "block";
}
document.addEventListener("DOMContentLoaded", () => {
  const whatsappBtn = document.querySelector(".whatsapp-float");
  const hora = new Date().getHours();

  let mensagem = "";

  if (hora >= 5 && hora < 12) {
    mensagem = "Bom dia! Agende seu corte ✂️";
  } else if (hora >= 12 && hora < 18) {
    mensagem = "Boa tarde! Reserve seu horário 💈";
  } else {
    mensagem = "Boa noite! Fale conosco no WhatsApp 🌙";
  }

  whatsappBtn.setAttribute("data-tooltip", mensagem);
});
