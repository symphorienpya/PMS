const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const formNotice = document.getElementById('formNotice');

menuToggle.addEventListener('click', () => {
  siteNav.classList.toggle('show');
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 740) {
    siteNav.classList.remove('show');
  }
});

function handleSubmit(event) {
  event.preventDefault();
  formNotice.textContent = 'Thank you! Your message has been noted — I will follow up soon.';
  event.target.reset();
}
