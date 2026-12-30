/* The six-camera demo on the camera-floor-map page. It loads when it comes near, in place of a still picture.
   The demo is one file, camera-floor-map/linked-cameras.html: copy a new one over it to replace it. */
(function () {
  var place = document.getElementById('linked');
  var frame = document.createElement('iframe');
  frame.title = 'Demo: one floor plan and six linked cameras';
  frame.src = 'linked-cameras.html';

  frame.onload = function () {
    var inner = frame.contentDocument, style = inner.createElement('style');
    inner.head.append(style);
    function fit() {
      // The page around it has the heading, the notes and the credit. A finger moving up or down over a
      // camera picture scrolls the page, and on a phone held sideways the plan stays lower than the screen.
      style.textContent = 'html{overflow:hidden}body{background:#fff;padding:12px}h1,.lead,.notes,footer{display:none}' +
        '.camera{touch-action:pan-y pinch-zoom}@media(max-width:899px){.middle{max-width:' + 1.1 * innerHeight + 'px}}';
      frame.style.height = inner.body.offsetHeight + 'px';
    }
    fit();
    new ResizeObserver(fit).observe(inner.body);
    addEventListener('resize', fit);
    place.classList.add('live');
  };

  document.getElementById('linked-how').hidden = false;
  new IntersectionObserver(function (entries, watcher) {
    if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
    watcher.disconnect();
    place.append(frame);
  }, {rootMargin: '300px'}).observe(place);
})();
