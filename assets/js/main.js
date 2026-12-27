(function () {
    'use strict';

    var EMAILJS_PUBLIC_KEY = 'ODcQTFUkQ1IRCOrT8';
    var EMAILJS_SERVICE_ID = 'default_service';
    var EMAILJS_TEMPLATE_ID = 'template_5xuhz4q';

    var root = document.documentElement;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Theme

    var themeToggle = document.querySelector('.theme-toggle');
    var particlesConfig = null;

    function currentTheme() {
        return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }

    function syncThemeToggle() {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    }

    themeToggle.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try {
            localStorage.setItem('theme', next);
        } catch (e) {}
        syncThemeToggle();
        startParticles();
    });
    syncThemeToggle();

    // Mobile menu

    var menuToggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('nav-menu');

    function setMenu(open) {
        menu.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    menuToggle.addEventListener('click', function () {
        setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Header border and active section link

    var header = document.querySelector('.header');
    function onScroll() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar__list a[href^="#"]'));
    if ('IntersectionObserver' in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    var active = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('is-active', active);
                    if (active) link.setAttribute('aria-current', 'true');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main > section[id]').forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

    // Reveal on scroll

    var revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reducedMotion) {
        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
        revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
        revealItems.forEach(function (item) { item.classList.add('is-visible'); });
    }

    // Typed roles

    if (window.Typed && !reducedMotion) {
        document.getElementById('text-animated').textContent = '';
        new Typed('#text-animated', {
            strings: ['Frontend', 'Mobile', 'Backend', 'Full-Stack'],
            typeSpeed: 75,
            backSpeed: 50,
            startDelay: 400,
            backDelay: 1600,
            smartBackspace: true,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // Particles background (re-created on theme change so the color matches)

    function startParticles() {
        if (!window.particlesJS || reducedMotion || !particlesConfig) return;
        if (window.pJSDom && window.pJSDom.length) {
            window.pJSDom.forEach(function (instance) { instance.pJS.fn.vendors.destroypJS(); });
            window.pJSDom = [];
        }
        var color = getComputedStyle(root).getPropertyValue('--particles').trim() || '#8fa3c7';
        var config = JSON.parse(JSON.stringify(particlesConfig));
        config.particles.color.value = color;
        config.particles.line_linked.color = color;
        window.particlesJS('particles-js', config);
    }

    if (window.particlesJS && !reducedMotion) {
        fetch('assets/js/particles.json')
            .then(function (response) { return response.json(); })
            .then(function (config) {
                particlesConfig = config;
                startParticles();
            })
            .catch(function () {});
    }

    // Contact form (EmailJS)

    var form = document.getElementById('formulario');
    var submitButton = form.querySelector('.form__submit');
    var submitLabel = form.querySelector('.form__submit-label');
    var status = form.querySelector('.form__status');

    if (window.emailjs) {
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    function setStatus(message, type) {
        status.textContent = message;
        status.classList.toggle('is-success', type === 'success');
        status.classList.toggle('is-error', type === 'error');
    }

    function setSending(sending) {
        form.classList.toggle('is-sending', sending);
        submitButton.disabled = sending;
        submitLabel.textContent = sending ? 'Sending…' : 'Send message';
    }

    function validate() {
        var firstInvalid = null;
        Array.prototype.forEach.call(form.querySelectorAll('input, textarea'), function (field) {
            if (field.value.trim() === '') field.value = '';
            var valid = field.checkValidity();
            field.setAttribute('aria-invalid', String(!valid));
            if (!valid && !firstInvalid) firstInvalid = field;
        });
        if (firstInvalid) firstInvalid.focus();
        return !firstInvalid;
    }

    form.addEventListener('input', function (event) {
        if (event.target.getAttribute('aria-invalid') === 'true' && event.target.checkValidity()) {
            event.target.setAttribute('aria-invalid', 'false');
        }
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!validate()) {
            setStatus('Please fill in every field with a valid email address.', 'error');
            return;
        }
        if (!window.emailjs) {
            setStatus('The form could not load. Please email me at diego.productividad@gmail.com.', 'error');
            return;
        }

        setSending(true);
        setStatus('', null);

        window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
            .then(function () {
                form.reset();
                setStatus('Thanks! Your message was sent. I will contact you soon.', 'success');
            }, function () {
                setStatus('Sorry, the message could not be sent. Please try again or email me at diego.productividad@gmail.com.', 'error');
            })
            .then(function () {
                setSending(false);
            });
    });

    document.getElementById('year').textContent = new Date().getFullYear();
})();
