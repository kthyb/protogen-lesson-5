const linkButtons = document.querySelectorAll('.link-btn');

linkButtons.forEach((button) => {
  button.addEventListener('pointerdown', () => {
    button.classList.add('is-pressed');
  });

  const release = () => button.classList.remove('is-pressed');

  button.addEventListener('pointerup', release);
  button.addEventListener('pointerleave', release);
});
