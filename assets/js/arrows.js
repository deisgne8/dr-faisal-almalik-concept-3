// Give forward actions the homepage arrow, including content inserted by the demo flows.
(function () {
  function update(control) {
    if (!control || !control.matches || !control.matches('a, button')) return;
    if (control.matches('a[target="_blank"], a[download]')) return;
    control.querySelectorAll('.direction-arrow').forEach(function (arrow) {
      if (arrow.textContent === '↗') arrow.textContent = '→';
    });
    Array.from(control.childNodes).forEach(function (node) {
      if (node.nodeType !== Node.TEXT_NODE || !/[↗→]/.test(node.textContent)) return;
      var fragment = document.createDocumentFragment();
      node.textContent.split(/([↗→])/).forEach(function (part) {
        if (part === '↗' || part === '→') {
          var arrow = document.createElement('span');
          arrow.className = 'direction-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';
          fragment.appendChild(arrow);
        } else if (part) fragment.appendChild(document.createTextNode(part));
      });
      node.replaceWith(fragment);
    });
  }
  function scan(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('a, button')) update(node);
    node.querySelectorAll('a, button').forEach(update);
  }
  document.querySelectorAll('a, button').forEach(update);
  new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === 'characterData') {
        var parent = record.target.parentElement;
        if (parent && !parent.closest('.direction-arrow')) update(parent.closest('a, button'));
      } else {
        if (record.target.matches && record.target.matches('a, button')) update(record.target);
        record.addedNodes.forEach(scan);
      }
    });
  }).observe(document.body, {subtree:true, childList:true, characterData:true});
})();
