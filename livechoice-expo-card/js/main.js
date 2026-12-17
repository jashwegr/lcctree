(function () {
  'use strict';

  var WA_NUMBER = '918469071062';

  var form = document.getElementById('inquiryForm');
  var msg = document.getElementById('formMsg');
  var yr = document.getElementById('yr');

  if (yr) yr.textContent = new Date().getFullYear();
  if (!form) return;

  function setError(input, text) {
    input.classList.add('invalid');
    msg.textContent = text;
    input.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = '';
    ['name', 'phone', 'need'].forEach(function (id) {
      document.getElementById(id).classList.remove('invalid');
    });

    var nameEl = document.getElementById('name');
    var phoneEl = document.getElementById('phone');
    var needEl = document.getElementById('need');

    var name = nameEl.value.trim();
    var phone = phoneEl.value.replace(/[^\d+]/g, '');
    var need = needEl.value.trim();

    // Indian mobile: 10 digits, optionally prefixed by +91 / 91 / 0
    var digits = phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');

    if (name.length < 2) return setError(nameEl, 'Please enter your name.');
    if (!/^\d{10}$/.test(digits)) return setError(phoneEl, 'Please enter a valid 10-digit phone number.');
    if (need.length < 2) return setError(needEl, 'Please tell us what you are looking for.');

    var text =
      'Hi Gaurang, I visited your stall at GMDC Engineering Expo (Dome A38).\n\n' +
      'Name: ' + name + '\n' +
      'Phone: ' + digits + '\n' +
      'Requirement: ' + need + '\n\n' +
      'Please get in touch with me.';

    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    msg.style.color = '#c9f5d8';
    msg.textContent = 'Opening WhatsApp… tap Send to share your inquiry.';
  });

  // Clear red outline as soon as the user edits a field
  form.addEventListener('input', function (e) {
    if (e.target.classList) e.target.classList.remove('invalid');
  });
})();
