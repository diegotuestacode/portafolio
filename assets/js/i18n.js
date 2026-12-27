/*
 * Minimal EN/ES switcher shared by the portfolio and the CV.
 * English lives in the HTML; translations come from window.I18N_ES (one file per page).
 *   data-i18n="key"                 replaces the element's innerHTML
 *   data-i18n-attr="attr:key;..."   replaces attribute values (alt, aria-label, href, content...)
 * The inline script in <head> picks the initial language (?lang=, saved choice, browser)
 * and hides the page until this file has applied it, so there is no flash of English.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'lang';
    var SUPPORTED = ['en', 'es'];
    var root = document.documentElement;
    var dict = { en: {}, es: window.I18N_ES || {} };
    var originals = [];
    var listeners = [];
    var current = SUPPORTED.indexOf(root.lang) !== -1 ? root.lang : 'en';

    function attrPairs(el) {
        return el.getAttribute('data-i18n-attr').split(';').map(function (pair) {
            return pair.trim().split(':');
        }).filter(function (pair) { return pair.length === 2; });
    }

    function capture() {
        document.querySelectorAll('[data-i18n], [data-i18n-attr]').forEach(function (el) {
            var entry = { el: el, key: el.getAttribute('data-i18n'), html: null, attrs: [] };
            if (entry.key) entry.html = el.innerHTML;
            if (el.hasAttribute('data-i18n-attr')) {
                attrPairs(el).forEach(function (pair) {
                    entry.attrs.push({ name: pair[0], key: pair[1], en: el.getAttribute(pair[0]) });
                });
            }
            originals.push(entry);
        });
    }

    function apply(lang) {
        var table = dict[lang];
        originals.forEach(function (entry) {
            var missing = false;
            if (entry.key) {
                if (lang === 'en') entry.el.innerHTML = entry.html;
                else if (Object.prototype.hasOwnProperty.call(table, entry.key)) entry.el.innerHTML = table[entry.key];
                else missing = true;
            }
            entry.attrs.forEach(function (attr) {
                if (lang === 'en') entry.el.setAttribute(attr.name, attr.en);
                else if (Object.prototype.hasOwnProperty.call(table, attr.key)) entry.el.setAttribute(attr.name, table[attr.key]);
                else missing = true;
            });
            entry.el.toggleAttribute('data-i18n-missing', missing);
        });

        root.lang = lang;
        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
        });
    }

    function set(lang, options) {
        if (SUPPORTED.indexOf(lang) === -1) return;
        current = lang;
        apply(lang);
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}

        if (window.URLSearchParams && window.history && history.replaceState) {
            var url = new URL(window.location.href);
            if (url.searchParams.has('lang')) {
                url.searchParams.set('lang', lang);
                history.replaceState(history.state, '', url);
            }
        }

        if (!(options && options.silent)) {
            listeners.forEach(function (fn) { fn(lang); });
        }
    }

    window.I18N = {
        lang: function () { return current; },
        t: function (key, en) {
            if (current === 'en') return en;
            return Object.prototype.hasOwnProperty.call(dict[current], key) ? dict[current][key] : en;
        },
        set: set,
        onChange: function (fn) { listeners.push(fn); }
    };

    capture();
    apply(current);
    root.classList.remove('i18n-pending');

    document.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-lang]');
        if (btn) set(btn.getAttribute('data-lang'));
    });
})();
