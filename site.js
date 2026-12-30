// Shared page helpers for the jao.life sites: the Auto/Light/Dark theme
// switch, copy buttons, share buttons and print buttons.
//
// Theme: the choice is stored in this browser only, under the key "jao-theme".
// "auto" follows the device setting and is the default. It is never sent
// anywhere. Every page keeps working without this file.
(function () {
  'use strict';

  var KEY = 'jao-theme';
  var root = document.documentElement;
  var CHOICES = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']];

  function readTheme() {
    try {
      var value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : 'auto';
    } catch (error) {
      return 'auto';
    }
  }

  function applyTheme(choice) {
    if (choice === 'light' || choice === 'dark') {
      root.setAttribute('data-theme', choice);
    } else {
      root.removeAttribute('data-theme');
    }
    var buttons = document.querySelectorAll('[data-theme-switch] button[data-theme-choice]');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-theme-choice') === choice;
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function saveTheme(choice) {
    try {
      if (choice === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch (error) {}
    applyTheme(choice);
  }

  function buildSwitch() {
    var place = document.querySelector('footer') || document.querySelector('[data-site-foot]');
    if (!place || place.querySelector('[data-theme-switch]')) return;
    var group = document.createElement('div');
    group.className = 'flex flex-wrap items-center justify-center gap-6px mt-6px mx-auto print:display-none';
    group.setAttribute('data-theme-switch', '');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Theme');
    for (var i = 0; i < CHOICES.length; i++) {
      var choice = CHOICES[i][0];
      var button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-theme-choice', choice);
      button.setAttribute('aria-pressed', 'false');
      button.className = 'min-h-44px min-w-44px px-12px py-0 border-1px-solid-hairline rounded-pill bg-panel-soft text-secondary-soft font-inherit text-max-12px-calc-11-4px-0-14vw leading-1-2 cursor-pointer transition-border-bg-color-0-15s-ease aria-pressed-true-border-accent-soft aria-pressed-true-bg-accent-soft aria-pressed-true-text-primary-soft aria-pressed-true-font-semibold focus-visible-outline-accent-2 motion-reduce:transition-none-2';
      button.textContent = CHOICES[i][1];
      group.appendChild(button);
    }
    place.appendChild(group);
    applyTheme(readTheme());
  }

  function flash(button, text) {
    var label = button.querySelector('[data-action-label]');
    if (!label) return;
    if (!button.dataset.originalLabel) button.dataset.originalLabel = label.textContent;
    label.textContent = text;
    button.setAttribute('data-copied', 'true');
    if (button._jaoTimer) clearTimeout(button._jaoTimer);
    button._jaoTimer = setTimeout(function () {
      label.textContent = button.dataset.originalLabel;
      button.removeAttribute('data-copied');
    }, 2000);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var box = document.createElement('textarea');
      box.value = text;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.top = '-1000px';
      document.body.appendChild(box);
      box.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {}
      document.body.removeChild(box);
      if (ok) resolve();
      else reject(new Error('copy failed'));
    });
  }

  function onClick(event) {
    var target = event.target;

    var themeButton = target && target.closest ? target.closest('[data-theme-switch] button[data-theme-choice]') : null;
    if (themeButton) {
      saveTheme(themeButton.getAttribute('data-theme-choice') || 'auto');
      return;
    }

    var button = target && target.closest ? target.closest('[data-copy], [data-share], [data-print]') : null;
    if (!button) return;

    if (button.hasAttribute('data-print')) {
      window.print();
      return;
    }

    if (button.hasAttribute('data-copy')) {
      var text = button.getAttribute('data-copy') || '';
      copyText(text).then(function () {
        flash(button, button.getAttribute('data-copied-label') || 'Copied');
      }, function () {
        flash(button, 'Copy failed');
      });
      return;
    }

    var url = button.getAttribute('data-share') || window.location.href;
    var title = button.getAttribute('data-share-title') || document.title;
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    copyText(url).then(function () {
      flash(button, 'Link copied');
    }, function () {
      flash(button, 'Copy failed');
    });
  }

  // Apply the saved theme at once, before the page paints, so there is no flash.
  applyTheme(readTheme());

  function init() {
    buildSwitch();
    document.addEventListener('click', onClick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
