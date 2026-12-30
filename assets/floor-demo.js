/* The two pictures on the camera-floor-map page. Without this file they stay still, with a ring on each. */
(function () {
  // The fit that the tool saved for these pictures, from photo pixels to plan pixels.
  var toPlan = [[-0.23036724849281306, -0.9071001134139541, 977.9936307336194],
    [0.0036298461644540493, -1.5034191772625247, 1426.4447422149249],
    [4.761752130591156e-06, -0.0012961989418902903, 1]];
  var [[a, b, c], [d, e, f], [g, h, i]] = toPlan;
  var toPhoto = [[e * i - f * h, c * h - b * i, b * f - c * e],  // the same fit, turned round
    [f * g - d * i, a * i - c * g, c * d - a * f],
    [d * h - e * g, b * g - a * h, a * e - b * d]];
  var size = {photo: [2400, 1601], plan: [1400, 1400]};  // the pixels the fit was made in
  var MIDDLE = [702, 722], REACH = 470;  // the ring of desks on the plan
  var message = document.getElementById('demo-message');

  function move(point, fit) {
    var [u, v, w] = fit.map(function (row) { return row[0] * point[0] + row[1] * point[1] + row[2]; });
    return [u / w, v / w];
  }
  function mark(name, point, shown) {
    var ring = document.querySelector('#demo-' + name + ' i');
    ring.hidden = !shown;
    ring.style.left = 100 * point[0] / size[name][0] + '%';
    ring.style.top = 100 * point[1] / size[name][1] + '%';
  }
  function follow(from, point) {
    var onPlan = from === 'plan' ? point : move(point, toPlan);
    var onPhoto = from === 'photo' ? point : move(point, toPhoto);
    var atDesks = Math.hypot(onPlan[0] - MIDDLE[0], onPlan[1] - MIDDLE[1]) < REACH;
    var inPhoto = onPhoto[0] >= 0 && onPhoto[0] < 2400 && onPhoto[1] >= 0 && onPhoto[1] < 1601;
    mark('plan', onPlan, atDesks && inPhoto);
    mark('photo', onPhoto, atDesks && inPhoto);
    message.textContent = !atDesks ? 'Point at the desks: the match does not hold anywhere else.'
      : !inPhoto ? 'This spot is outside the photo.'
      : 'The ring on the ' + (from === 'photo' ? 'plan' : 'photo') + ' is the same spot.';
  }
  document.getElementById('demo-how').hidden = false;
  ['photo', 'plan'].forEach(function (name) {
    var picture = document.getElementById('demo-' + name);
    picture.onpointermove = picture.onpointerdown = function (event) {
      var box = picture.getBoundingClientRect();
      follow(name, [(event.clientX - box.x) / box.width * size[name][0], (event.clientY - box.y) / box.height * size[name][1]]);
    };
  });
})();
