// Before/after slider (only runs on the home page)
(function () {
  var s = document.getElementById('slider');
  if (!s) return;
  var b = document.getElementById('before');
  var h = document.getElementById('handle');
  function set(v) {
    b.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
    h.style.left = v + '%';
  }
  s.addEventListener('input', function () { set(s.value); });
  set(50);
})();

// Quote form: opens an email draft (only runs on the contact page)
(function () {
  var form = document.getElementById('qform');
  if (!form) return;
  // TODO: replace with Damian's real email address
  var TO = 'damian@example.com';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var body = 'Name: ' + f.get('name') +
      '\nPhone: ' + f.get('phone') +
      '\nVehicle: ' + f.get('vehicle') +
      '\nLocation: ' + f.get('location') +
      '\nService: ' + f.get('service') +
      '\n\n' + f.get('notes');
    location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent('Quote request: ' + f.get('service')) +
      '&body=' + encodeURIComponent(body);
  });
})();
