// Espera a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {

    const header = document.querySelector('.main-header');
    const burgerMenu = document.getElementById('burger-menu');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    // 1. Funcionalidad del Header "Sticky"
    // ======================================
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('sticky-header');
        } else {
            header.classList.remove('sticky-header');
        }
    }

    // 2. Funcionalidad del Menú Hamburguesa (Móvil)
    // =============================================
    function toggleMobileMenu() {
        navLinks.classList.toggle('active');
        
        // Cambiar el ícono de hamburguesa a "X"
        const icon = burgerMenu.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }

    // 3. Cerrar Menú Móvil al hacer clic en un enlace
    // ===============================================
    function closeMobileMenu() {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = burgerMenu.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }

    // Asignar Eventos
    // =================
    
    // Evento de Scroll para el header
    window.addEventListener('scroll', handleScroll);

    // Evento de Clic para el botón hamburguesa
    burgerMenu.addEventListener('click', toggleMobileMenu);

    // Eventos de Clic para cada enlace del menú (para cerrar el menú móvil)
    navLinksItems.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

});