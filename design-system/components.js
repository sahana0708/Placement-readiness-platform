(function () {
  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }
  function qsa(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  qsa('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetSel = btn.getAttribute('data-copy');
      var el = qs(targetSel);
      if (!el) return;
      var text = 'value' in el ? el.value : el.textContent;
      if (!text) return;
      navigator.clipboard.writeText(text).then(function () {
        var original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = original; }, 1200);
      }).catch(function () {
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (_) {}
      });
    });
  });

  var proofIds = [
    'ui-built', 'ui-built-proof',
    'logic-working', 'logic-working-proof',
    'test-passed', 'test-passed-proof',
    'deployed', 'deployed-proof'
  ];
  var NS = 'kodnest-proof:';
  proofIds.forEach(function (id) {
    var el = qs('#' + id);
    if (!el) return;
    var key = NS + id;
    try {
      var saved = localStorage.getItem(key);
      if (saved !== null) {
        if (el.type === 'checkbox') el.checked = saved === 'true';
        else el.value = saved;
      }
      el.addEventListener('input', function () {
        try {
          if (el.type === 'checkbox') localStorage.setItem(key, String(el.checked));
          else localStorage.setItem(key, el.value || '');
        } catch (_) {}
      });
    } catch (_) {}
  });

  function updateStatus() {
    var badge = qs('#status-badge');
    if (!badge) return;
    var checks = ['ui-built', 'logic-working', 'test-passed', 'deployed'].map(function (id) {
      var el = qs('#' + id);
      return el && el.checked;
    });
    var count = checks.filter(Boolean).length;
    badge.className = 'badge neutral';
    badge.textContent = 'Not Started';
    if (count > 0 && count < 4) {
      badge.className = 'badge warning';
      badge.textContent = 'In Progress';
    } else if (count === 4) {
      badge.className = 'badge shipped';
      badge.textContent = 'Shipped';
    }
  }
  ['ui-built','logic-working','test-passed','deployed'].forEach(function (id) {
    var el = qs('#' + id);
    if (el) el.addEventListener('change', updateStatus);
  });
  updateStatus();
})();
