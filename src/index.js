import './styles.css';

const menuBtn = document.querySelector('.menuBtn');
const overlay = document.getElementById('overlay-nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  overlay.classList.toggle('active');
});
