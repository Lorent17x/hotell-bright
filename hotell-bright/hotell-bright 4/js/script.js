/* script.js – Hamburgermeny */

document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.getElementById('hamburger');
  var navLista = document.getElementById('nav-lista');

  if (hamburger && navLista) {
    hamburger.addEventListener('click', function () {
      navLista.classList.toggle('oppen');
      hamburger.setAttribute(
        'aria-expanded',
        navLista.classList.contains('oppen') ? 'true' : 'false'
      );
    });
  }
});
