const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.header nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
// Starter enquiry form: prepares an email; it does not store submissions.
document.getElementById('enquiry').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`LEX website enquiry: ${data.get('service')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\\nEmail: ${data.get('email')}\\nService: ${data.get('service')}\\n\\nMessage:\\n${data.get('message')}`);
  window.location.href = `mailto:lexwebventures@gmail.com?subject=${subject}&body=${body}`;
});
