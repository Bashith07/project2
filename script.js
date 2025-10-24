// ===== MOBILE MENU =====
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

navToggle?.addEventListener('click', () => {
  nav.classList.toggle('active');
});


// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector("input[name='name']");
  const email = form.querySelector("input[name='email']");
  const message = form.querySelector("textarea[name='message']");

  // Validation
  if (!name?.value.trim()) {
    alert("Please enter your name.");
    name.focus();
    return;
  }

  if (!email?.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
    alert("Please enter a valid email address.");
    email.focus();
    return;
  }

  if (!message?.value.trim()) {
    alert("Please enter your message.");
    message.focus();
    return;
  }

  alert("Thank you! We will get back to you soon.");
  form.reset();
}

// Attach submit handler safely
const contactForm = document.querySelector("#contactForm");
contactForm?.addEventListener("submit", submitContact);


const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.querySelectorAll('.carousel-slide'));

let currentIndex = 0;
let slideWidth = slides[0]?.getBoundingClientRect().width || 0;

function updateSizes() {
  slideWidth = slides[0]?.getBoundingClientRect().width || 0;
  moveTo(currentIndex);
  updateButtons();
}

function moveTo(index) {

  const lastIndex = Math.max(0, slides.length - 1);
  if (index < 0) index = 0;
  if (index > lastIndex) index = lastIndex;

  currentIndex = index;
  const x = -currentIndex * slideWidth;
  track.style.transform = `translateX(${x}px)`;

  updateButtons();
}

function updateButtons() {
  if (!prevBtn || !nextBtn) return;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === slides.length - 1;
  // optional visual class
  prevBtn.classList.toggle('disabled', prevBtn.disabled);
  nextBtn.classList.toggle('disabled', nextBtn.disabled);
}

nextBtn.addEventListener('click', () => {
  if (currentIndex < slides.length - 1) moveTo(currentIndex + 1);
});
prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) moveTo(currentIndex - 1);
});


window.addEventListener('resize', updateSizes);


window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' && currentIndex < slides.length - 1) moveTo(currentIndex + 1);
  if (e.key === 'ArrowLeft' && currentIndex > 0) moveTo(currentIndex - 1);
});

updateSizes();
