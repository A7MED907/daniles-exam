window.addEventListener('DOMContentLoaded', function() {
    // Always scroll to top on reload
    window.scrollTo(0, 0);

    // Preloader fade out
    window.addEventListener('load', function() {
        document.body.classList.remove('preload');
    });

    // Typed.js headline
    new Typed('#typed', {
        strings: ["Larry Daniels", "Developer", "Designer"],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1200,
        startDelay: 300,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });

    // Navbar active link on scroll
    const sections = document.querySelectorAll('section[id], div.numbers');
    const navLinks = document.querySelectorAll('.navbar-nav > li > a');

    function setActiveNav() {
        let scrollPos = window.scrollY || window.pageYOffset;
        let found = false;
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const top = rect.top + window.scrollY - 80; // adjust for navbar height
            if (scrollPos >= top - 1) {
                navLinks.forEach(link => link.classList.remove('active'));
                let id = section.id || (section.classList.contains('numbers') ? 'numbers' : '');
                if (id) {
                    let link = document.querySelector('.navbar-nav > li > a[href="#' + id + '"]');
                    if (link) link.classList.add('active');
                    found = true;
                }
            }
        });
        // If no section matched, set Home as active
        if (!found) {
            navLinks.forEach(link => link.classList.remove('active'));
            let homeLink = document.querySelector('.navbar-nav > li > a[href="#home"]');
            if (homeLink) homeLink.classList.add('active');
        }
    }

    window.addEventListener('scroll', setActiveNav);
    setActiveNav();
});
