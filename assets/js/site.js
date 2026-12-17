// Page behaviour: particle background, scroll animations and the copy button.
// Replaces the theme's app.min.js, which also ran a typing effect and shuffled
// a #skills list that this site does not have, and threw on every page load.
document.addEventListener('DOMContentLoaded', function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.particlesJS && !reduceMotion) {
    particlesJS.load('particles-js', '/assets/particles.json');
  }

  if (window.AOS) {
    AOS.init({ disable: 'mobile', offset: 120, duration: 600, easing: 'ease-in-sine', once: true });
  }

  var button = document.querySelector('.copy-button');
  if (button) {
    var label = button.querySelector('.copy-label');
    button.addEventListener('click', function () {
      var commands = Array.prototype.map.call(
        document.querySelectorAll('.terminal-body .command'),
        function (el) { return el.textContent; }
      ).join('\n');
      navigator.clipboard.writeText(commands).then(function () {
        label.textContent = 'Copied';
        setTimeout(function () { label.textContent = 'Copy'; }, 2000);
      });
    });
  }
});
