// Scroll reveal
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
});

// Valentine buttons
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const response = document.getElementById('response');

yesBtn.onclick = () => {
  response.textContent = "Yay 💗 I knew it. Your boy is smiling way too much right now.";
};

noBtn.onclick = () => {
  response.textContent = "Nice try, Malkin 😌 It was always yes.";
};
