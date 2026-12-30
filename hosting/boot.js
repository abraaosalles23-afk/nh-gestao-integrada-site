(function () {
  function hide() {
    var b = document.getElementById('boot');
    if (!b) return;
    b.classList.add('gone');
    setTimeout(function () {
      if (b.parentNode) b.parentNode.removeChild(b);
    }, 400);
  }
  if (document.readyState === 'complete') {
    setTimeout(hide, 150);
  } else {
    window.addEventListener('load', function () {
      setTimeout(hide, 150);
    });
  }
})();
