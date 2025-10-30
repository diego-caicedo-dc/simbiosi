document.addEventListener('DOMContentLoaded', () => {

    // Scroll suave al hacer clic en los enlaces del menú
    document.querySelectorAll('.navbar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Resalta el enlace activo
            document.querySelectorAll('.navbar a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Expandir/cerrar tarjetas interactivas
    document.querySelectorAll('.interactive-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });

    // Cambia el enlace activo al hacer scroll
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.navbar a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 100 && pageYOffset < sectionTop + sectionHeight - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});