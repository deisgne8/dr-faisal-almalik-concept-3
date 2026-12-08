/* Keep native selects as the source of truth while presenting a branded menu. */
(function () {
  const controls = new Map();
  let openControl = null;
  let activeIndex = -1;
  let sequence = 0;
  const list = document.createElement('div');
  list.className = 'brand-select-list';
  list.id = 'brand-select-list';
  list.setAttribute('role', 'listbox');
  list.hidden = true;
  document.body.appendChild(list);

  function sync(control) {
    const select = control.select;
    const option = select.selectedOptions[0];
    control.value.textContent = option ? option.textContent.trim() : '';
    control.button.disabled = select.matches(':disabled');
    if (openControl === control && control.button.disabled) close();
  }

  function place() {
    if (!openControl) return;
    const rect = openControl.button.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const spaceAbove = rect.top - 8;
    const above = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(80, Math.min(260, above ? spaceAbove : spaceBelow));
    list.style.left = Math.max(8, rect.left) + 'px';
    list.style.width = Math.min(rect.width, window.innerWidth - 16) + 'px';
    list.style.maxHeight = maxHeight + 'px';
    list.style.top = (above ? Math.max(8, rect.top - Math.min(list.scrollHeight, maxHeight) - 6) : rect.bottom + 6) + 'px';
  }

  function render() {
    const control = openControl;
    if (!control) return;
    list.replaceChildren();
    [...control.select.options].forEach((option, index) => {
      const item = document.createElement('div');
      item.id = 'brand-select-option-' + control.id + '-' + index;
      item.className = 'brand-select-option' + (index === activeIndex ? ' is-active' : '');
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(index === control.select.selectedIndex));
      if (option.disabled || option.parentElement.disabled) item.setAttribute('aria-disabled', 'true');
      const text = document.createElement('span'); text.textContent = option.textContent;
      item.appendChild(text);
      if (index === control.select.selectedIndex) {
        const check = document.createElement('span'); check.className = 'brand-select-option-check';
        check.setAttribute('aria-hidden', 'true'); check.textContent = '✓'; item.appendChild(check);
      }
      item.addEventListener('pointerdown', event => event.preventDefault());
      item.addEventListener('click', () => choose(index));
      list.appendChild(item);
    });
    const active = list.children[activeIndex];
    if (active) control.button.setAttribute('aria-activedescendant', active.id);
    else control.button.removeAttribute('aria-activedescendant');
    place();
  }

  function close() {
    if (!openControl) return;
    openControl.button.setAttribute('aria-expanded', 'false');
    openControl.button.removeAttribute('aria-activedescendant');
    list.hidden = true; list.replaceChildren(); openControl = null; activeIndex = -1;
  }

  function open(control, direction) {
    if (control.button.disabled) return;
    if (openControl && openControl !== control) close();
    openControl = control;
    activeIndex = control.select.selectedIndex;
    if (activeIndex < 0) activeIndex = direction < 0 ? control.select.options.length - 1 : 0;
    control.button.setAttribute('aria-expanded', 'true');
    list.hidden = false; render();
    list.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }

  function choose(index) {
    if (!openControl) return;
    const control = openControl; const option = control.select.options[index];
    if (!option || option.disabled || option.parentElement.disabled) return;
    const changed = control.select.selectedIndex !== index;
    control.select.selectedIndex = index; control.error.textContent = '';
    control.button.removeAttribute('aria-invalid'); sync(control); close();
    if (changed) {
      control.select.dispatchEvent(new Event('input', { bubbles: true }));
      control.select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    control.button.focus();
  }

  function move(direction) {
    const options = openControl.select.options;
    let index = activeIndex;
    for (let i = 0; i < options.length; i++) {
      index = Math.max(0, Math.min(options.length - 1, index + direction));
      if (!options[index].disabled && !options[index].parentElement.disabled) break;
    }
    activeIndex = index; render(); list.children[index]?.scrollIntoView({ block: 'nearest' });
  }

  function enhance(select) {
    if (controls.has(select) || select.multiple || select.size > 1) return;
    const id = ++sequence;
    const wrapper = document.createElement('div'); wrapper.className = 'brand-select';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'brand-select-trigger';
    button.setAttribute('role', 'combobox'); button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-controls', list.id);
    const value = document.createElement('span'); value.className = 'brand-select-value'; value.id = 'brand-select-value-' + id;
    const chevron = document.createElement('span'); chevron.className = 'brand-select-chevron'; chevron.setAttribute('aria-hidden', 'true');
    button.append(value, chevron);
    const error = document.createElement('span'); error.className = 'brand-select-error'; error.id = 'brand-select-error-' + id; error.setAttribute('role', 'alert');
    wrapper.append(button, error); select.after(wrapper);
    const label = select.labels && select.labels[0];
    if (label) {
      if (!label.id) label.id = 'brand-select-label-' + id;
      button.setAttribute('aria-labelledby', label.id + ' ' + value.id);
      label.addEventListener('click', event => {
        if (event.target.closest('.brand-select')) return;
        event.preventDefault(); button.focus();
      });
    }
    else button.setAttribute('aria-label', select.getAttribute('aria-label') || 'Choose an option');
    button.setAttribute('aria-describedby', error.id);
    if (select.required) button.setAttribute('aria-required', 'true');
    select.classList.add('brand-select-native'); select.tabIndex = -1; select.setAttribute('aria-hidden', 'true');
    const control = { select, button, value, error, id }; controls.set(select, control); sync(control);
    button.addEventListener('click', event => { event.preventDefault(); if (openControl === control) close(); else open(control, 1); });
    button.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (openControl !== control) open(control, event.key === 'ArrowDown' ? 1 : -1); else move(event.key === 'ArrowDown' ? 1 : -1); }
      else if (event.key === 'Home' && openControl === control) { event.preventDefault(); activeIndex = -1; move(1); }
      else if (event.key === 'End' && openControl === control) { event.preventDefault(); activeIndex = control.select.options.length; move(-1); }
      else if ((event.key === 'Enter' || event.key === ' ') && openControl === control) { event.preventDefault(); choose(activeIndex); }
      else if (event.key === 'Escape' && openControl === control) { event.preventDefault(); close(); }
      else if (event.key === 'Tab' && openControl === control) close();
      else if (event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        if (openControl !== control) open(control, 1);
        const now = Date.now();
        control.search = (now - (control.searchTime || 0) < 700 ? control.search || '' : '') + event.key.toLocaleLowerCase();
        control.searchTime = now;
        const options = [...control.select.options];
        const index = options.findIndex(option => !option.disabled && !option.parentElement.disabled && option.textContent.trim().toLocaleLowerCase().startsWith(control.search));
        if (index >= 0) { activeIndex = index; render(); list.children[index]?.scrollIntoView({ block: 'nearest' }); }
      }
    });
    select.addEventListener('change', () => { sync(control); error.textContent = ''; button.removeAttribute('aria-invalid'); });
    select.addEventListener('invalid', event => {
      event.preventDefault(); error.textContent = select.validationMessage; button.setAttribute('aria-invalid', 'true');
      const firstInvalid = select.form && [...select.form.elements].find(field => field.willValidate && field.validity && !field.validity.valid);
      if (!firstInvalid || firstInvalid === select) button.focus();
    });
    new MutationObserver(() => { sync(control); if (openControl === control) render(); }).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'selected', 'label'] });
  }

  document.querySelectorAll('main#content select').forEach(enhance);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType !== 1 || node.closest('.brand-select-list')) return;
    if (node.matches('select')) enhance(node);
    node.querySelectorAll?.('select').forEach(enhance);
  }))).observe(document.querySelector('main#content'), { childList: true, subtree: true });
  document.addEventListener('pointerdown', event => { if (openControl && !list.contains(event.target) && !openControl.button.contains(event.target)) close(); });
  document.addEventListener('change', () => Promise.resolve().then(() => controls.forEach(sync)));
  document.addEventListener('reset', () => setTimeout(() => controls.forEach(sync), 0));
  window.addEventListener('hashchange', () => { close(); controls.forEach(sync); });
  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, true);
})();
