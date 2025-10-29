// wwwroot/js/header.js
(function () {
    const btnMenu = document.getElementById('btnMenu');
    const drawer = document.getElementById('mainNav');

    if (!btnMenu || !drawer) return;

    btnMenu.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        btnMenu.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            const firstLink = drawer.querySelector('a,button');
            firstLink && firstLink.focus();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
            drawer.classList.remove('open');
            btnMenu.setAttribute('aria-expanded', 'false');
            btnMenu.focus();
        }
    });

    document.addEventListener('click', (e) => {
        if (drawer.classList.contains('open') && !drawer.contains(e.target) && e.target !== btnMenu) {
            drawer.classList.remove('open');
            btnMenu.setAttribute('aria-expanded', 'false');
        }
    });
})();
