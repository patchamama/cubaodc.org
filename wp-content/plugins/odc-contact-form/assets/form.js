(function () {
  'use strict';

  var cfg = window.odcCfForm || {};

  function text(root, name) {
    return (root.dataset && root.dataset[name]) || cfg[name] || '';
  }

  function clearErrors(form) {
    form.querySelectorAll('.odc-cf-error').forEach(function (el) { el.remove(); });
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  function setStatus(root, message, ok) {
    var box = root.querySelector('.odc-cf-status');
    if (!box) { return; }
    box.textContent = message || '';
    box.classList.toggle('is-success', !!ok);
    box.classList.toggle('is-error', !ok && !!message);
  }

  function applyChallenge(form, challenge) {
    if (!challenge) { return; }
    var tokenInput = form.querySelector('input[name="odc_cf_token"]');
    if (tokenInput && typeof challenge.token === 'string') { tokenInput.value = challenge.token; }
    var q = form.querySelector('.odc-cf-q');
    if (q && typeof challenge.question === 'string' && challenge.question !== '') { q.textContent = challenge.question; }
    var answer = form.querySelector('input[name="odc_cf_answer"]');
    if (answer) { answer.value = ''; }
  }

  function showFieldErrors(form, errors) {
    Object.keys(errors || {}).forEach(function (key) {
      if (!/^[a-z0-9_]+$/.test(key) || key === '_form') { return; }
      var id = key === 'odc_cf_answer' ? 'odc_cf_answer' : 'odc_cf_' + key;
      var control = form.querySelector('#' + id);
      if (!control) { return; }
      var span = document.createElement('span');
      span.className = 'odc-cf-error';
      span.id = id + '_err';
      span.setAttribute('role', 'alert');
      span.textContent = String(errors[key]);
      control.setAttribute('aria-invalid', 'true');
      control.insertAdjacentElement('afterend', span);
    });
  }

  // Cached pages embed a shared token: ask the server for a fresh single-use challenge on load.
  function refreshChallenge(root) {
    var form = root.querySelector('form.odc-cf-form');
    if (!form) { return; }
    var data = new FormData();
    data.append('action', cfg.challengeAction || 'odc_cf_challenge');
    fetch(cfg.ajaxUrl, { method: 'POST', body: data, credentials: 'same-origin' })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json && typeof json.token === 'string') { applyChallenge(form, json); }
      })
      .catch(function () { /* keep the embedded token */ });
  }

  function submitForm(root, form) {
    var button = form.querySelector('.odc-cf-submit');
    clearErrors(form);
    setStatus(root, text(root, 'sending'), false);
    if (button) { button.disabled = true; }

    fetch(cfg.ajaxUrl, { method: 'POST', body: new FormData(form), credentials: 'same-origin' })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json && json.success) {
          setStatus(root, json.message, true);
          form.reset();
          form.hidden = true;
          return;
        }
        setStatus(root, (json && json.message) || text(root, 'error'), false);
        showFieldErrors(form, json && json.errors);
        applyChallenge(form, json && json.challenge);
      })
      .catch(function () { setStatus(root, text(root, 'error'), false); })
      .then(function () { if (button) { button.disabled = false; } });
  }

  // Language links: re-render the form in the chosen language (the plain links work without JS).
  function switchLanguage(root, lang) {
    var refInput = root.querySelector('input[name="odc_cf_ref"]');
    var data = new FormData();
    data.append('action', cfg.switchAction || 'odc_cf_switch');
    data.append('lang', lang);
    data.append('ref', refInput ? refInput.value : window.location.href.split('#')[0]);
    return fetch(cfg.ajaxUrl, { method: 'POST', body: data, credentials: 'same-origin' })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json || !json.success || typeof json.html !== 'string') { throw new Error('switch'); }
        root.innerHTML = json.html; // server-rendered, escaped markup
        root.dataset.lang = json.lang;
        root.dataset.sending = json.sending || '';
        root.dataset.error = json.error || '';
      });
  }

  function init(root) {
    if (!window.fetch || !window.FormData) { return; } // no-JS fallback posts normally
    refreshChallenge(root);

    root.addEventListener('submit', function (ev) {
      var form = ev.target;
      if (!form || !form.matches || !form.matches('form.odc-cf-form')) { return; }
      ev.preventDefault();
      submitForm(root, form);
    });

    root.addEventListener('click', function (ev) {
      var link = ev.target.closest ? ev.target.closest('.odc-cf-switch a[data-lang]') : null;
      if (!link) { return; }
      ev.preventDefault();
      switchLanguage(root, link.getAttribute('data-lang')).catch(function () {
        window.location.href = link.href; // fall back to a normal page load
      });
    });
  }

  document.querySelectorAll('.odc-cf').forEach(init);
})();
