/* =============================================================
   PORTFÓLIO ACADÊMICO — ERICK FERNANDO
   JavaScript puro (vanilla), sem bibliotecas externas.
============================================================= */

/* -------------------------------------------------------------
   1. TEMA (DARK/LIGHT) COM PERSISTÊNCIA EM localStorage
------------------------------------------------------------- */
const THEME_KEY = "portfolio-theme";
const themeToggleBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeIcon.textContent = "🌙";
  }
}

// Restaura o tema salvo pelo usuário na última visita (padrão: dark)
const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
applyTheme(savedTheme);

themeToggleBtn.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const newTheme = isLight ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});

/* -------------------------------------------------------------
   2. MENU HAMBÚRGUER (RESPONSIVO < 768px)
------------------------------------------------------------- */
const menuToggleBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("nav");
const navLinks = document.querySelectorAll("[data-nav-link]");

function closeMobileMenu() {
  navMenu.classList.remove("is-open");
  menuToggleBtn.classList.remove("is-active");
  menuToggleBtn.setAttribute("aria-expanded", "false");
}

menuToggleBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  menuToggleBtn.classList.toggle("is-active", isOpen);
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

// Fecha o menu ao clicar em qualquer link de navegação (UX mobile)
navLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

/* -------------------------------------------------------------
   3. HEADER COM EFEITO DE VIDRO AO ROLAR A PÁGINA
------------------------------------------------------------- */
const header = document.getElementById("header");

function handleHeaderScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", handleHeaderScroll);
handleHeaderScroll();

/* -------------------------------------------------------------
   4. HIGHLIGHT DO ITEM ATIVO NO MENU (IntersectionObserver)
   Observa cada <section> e marca o link correspondente no nav
   conforme a seção fica visível no viewport.
------------------------------------------------------------- */
const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-50% 0px -50% 0px" } // considera "ativa" a seção cruzando o meio da tela
);

sections.forEach((section) => navObserver.observe(section));

/* -------------------------------------------------------------
   5. ANIMAÇÃO FADE-IN AO ENTRAR NO VIEWPORT (IntersectionObserver)
------------------------------------------------------------- */
const animatedElements = document.querySelectorAll("[data-animate]");

const fadeInObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // anima uma única vez
      }
    });
  },
  { threshold: 0.15 }
);

animatedElements.forEach((el) => fadeInObserver.observe(el));

/* -------------------------------------------------------------
   6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO + MODAL DE SUCESSO
------------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const mensagemInput = document.getElementById("mensagem");

const nomeError = document.getElementById("nomeError");
const emailError = document.getElementById("emailError");
const mensagemError = document.getElementById("mensagemError");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorEl, message) {
  input.classList.toggle("is-invalid", Boolean(message));
  errorEl.textContent = message || "";
}

function validateNome() {
  const value = nomeInput.value.trim();
  if (!value) {
    setFieldError(nomeInput, nomeError, "Por favor, informe seu nome.");
    return false;
  }
  setFieldError(nomeInput, nomeError, "");
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    setFieldError(emailInput, emailError, "Por favor, informe seu e-mail.");
    return false;
  }
  if (!EMAIL_REGEX.test(value)) {
    setFieldError(emailInput, emailError, "Informe um e-mail válido (ex: usuario@dominio.com).");
    return false;
  }
  setFieldError(emailInput, emailError, "");
  return true;
}

function validateMensagem() {
  const value = mensagemInput.value.trim();
  if (!value) {
    setFieldError(mensagemInput, mensagemError, "Por favor, escreva uma mensagem.");
    return false;
  }
  if (value.length < 10) {
    setFieldError(mensagemInput, mensagemError, "A mensagem deve ter no mínimo 10 caracteres.");
    return false;
  }
  setFieldError(mensagemInput, mensagemError, "");
  return true;
}

// Validação em tempo real ao sair do campo (blur)
nomeInput.addEventListener("blur", validateNome);
emailInput.addEventListener("blur", validateEmail);
mensagemInput.addEventListener("blur", validateMensagem);

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNomeValid = validateNome();
  const isEmailValid = validateEmail();
  const isMensagemValid = validateMensagem();

  if (isNomeValid && isEmailValid && isMensagemValid) {
    contactForm.reset();
    openModal();
  }
});

/* --- Modal customizado de sucesso (substitui o alert() nativo) --- */
const successModal = document.getElementById("successModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openModal() {
  successModal.hidden = false;
}

function closeModal() {
  successModal.hidden = true;
}

modalCloseBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

/* -------------------------------------------------------------
   7. ANO ATUAL NO RODAPÉ
------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
