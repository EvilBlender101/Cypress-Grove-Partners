// Check your fit: scores five answers in the browser and shows a result. Nothing is sent
// anywhere; "Continue" opens Get started with the answers filled in.
(function () {
  var form = document.getElementById('fit-form');
  var result = document.getElementById('fit-result');
  if (!form || !result) return;
  var error = document.getElementById('fit-error');
  var NAMES = ['mfr', 'county', 'amount', 'use', 'years'];

  function answer(name) {
    var checked = form.querySelector('input[name="' + name + '"]:checked');
    return checked ? checked.value : '';
  }

  function show(label, title, text, notes, canContinue, href) {
    document.getElementById('fit-result-label').textContent = label;
    document.getElementById('fit-result-title').textContent = title;
    document.getElementById('fit-result-text').textContent = text;
    var list = document.getElementById('fit-notes');
    list.textContent = '';
    notes.forEach(function (n) { var li = document.createElement('li'); li.textContent = n; list.appendChild(li); });
    list.hidden = notes.length === 0;
    var cont = document.getElementById('fit-continue');
    cont.hidden = !canContinue;
    if (href) cont.href = href;
    form.hidden = true;
    result.hidden = false;
    result.focus();
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('change', function () { error.hidden = true; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = {};
    var missing = NAMES.filter(function (n) { a[n] = answer(n); return !a[n]; });
    if (missing.length) {
      error.hidden = false;
      var first = form.querySelector('input[name="' + missing[0] + '"]');
      if (first) first.focus();
      return;
    }

    if (a.mfr === 'no') {
      show('Not a fit for us', 'We work only with manufacturers',
        'SBA still has options for your business. Its free Lender Match service at sba.gov connects small businesses with SBA lenders.',
        [], false);
      return;
    }

    var params = new URLSearchParams();
    if (a.county !== 'Other') params.set('county', a.county);
    params.set('amount', a.amount);
    params.set('use', a.use);
    params.set('notes', 'From the fit check: ' + a.years + ' in business.');
    var href = '/get-started?' + params.toString();

    if (a.county === 'Other') {
      show('Outside our area', 'We work in person across five counties',
        'Cypress Grove Partners visits shops in Hillsborough, Pinellas, Pasco, Polk and Manatee. If you are close by, get in touch anyway.',
        [], true, href);
      return;
    }

    var notes = [];
    if (a.years === 'Less than 2 years') notes.push('Lenders usually want two years of history. Newer shops still have options, and we will go through them with you.');
    if (a.amount === '$5M to $10M') notes.push('An SBA 7(a) loan goes up to $5 million. Larger projects can combine loans, and we will walk through how.');
    show('Worth a conversation', 'You look like a fit',
      'Manufacturers in Tampa Bay can qualify for SBA 7(a) financing with the 90% Made in America Loan Guarantee. Tell us a little more and Jack replies within one business day.',
      notes, true, href);
  });

  document.getElementById('fit-again').addEventListener('click', function () {
    result.hidden = true;
    form.hidden = false;
    form.querySelector('input').focus();
  });
})();
