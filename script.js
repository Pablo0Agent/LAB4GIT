document.addEventListener('DOMContentLoaded', () => {
  const przyciski = document.querySelectorAll('.subject-btn');

  przyciski.forEach((przycisk) => {
    przycisk.addEventListener('click', () => {
      const opis = przycisk.nextElementSibling;
      przycisk.classList.toggle('active');
      opis.classList.toggle('open');
    });
  });
});