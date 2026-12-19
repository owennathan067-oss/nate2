const bagCount = document.getElementById('bagCount');
const toast = document.getElementById('toast');
let bagItems = 0;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.quick-add').forEach((button) => {
  button.addEventListener('click', () => {
    bagItems += 1;
    bagCount.textContent = bagItems;
    showToast(`${button.dataset.item} added to your bag`);
  });
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('newsletterForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('email');
  document.getElementById('formMessage').textContent = `You're on the list — keep an eye on ${email.value}.`;
  email.value = '';
});
