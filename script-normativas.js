document.addEventListener('DOMContentLoaded', () => {
        const accordionToggles = document.querySelectorAll('.accordion-toggle');
        const navItems = document.querySelectorAll('.progress-menu li[data-section]');
        const sections = document.querySelectorAll('.content-section');
        const progress = document.querySelector('.progress-bar .progress');
        // Funcionalidad acordeón
        accordionToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const parent = toggle.parentElement;
                const isActive = parent.classList.contains('active');
                // Cerrar todos los acordeones
                document.querySelectorAll('.accordion-group').forEach(group => {
                    group.classList.remove('active');
                });
                // Abrir el acordeón clicado si no estaba activo
                if (!isActive) {
                    parent.classList.add('active');
                }
            });
        });
        // Funcionalidad de clics en ítems del menú
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSectionId = item.getAttribute('data-section');
                const targetSection = document.querySelector(`.content-section[data-section="${targetSectionId}"]`);
                if (targetSection) {
                    // Quitar clase active de todos los ítems
                    navItems.forEach(i => i.classList.remove('active'));
                    // Añadir clase active al ítem clicado
                    item.classList.add('active');
                    // Abrir el acordeón correspondiente
                    const parentAccordion = item.closest('.accordion-group');
                    if (parentAccordion) {
                        document.querySelectorAll('.accordion-group').forEach(group => {
                            group.classList.remove('active');
                        });
                        parentAccordion.classList.add('active');
                    }
                    // Desplazarse a la sección
                    const headerHeight = 40; 
                    window.scrollTo({
                        top: targetSection.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                    // Actualizar barra de progreso
                    updateProgressBar();
                }
            });
        });
        // IntersectionObserver para estado activo en scroll
        const observerOptions = {
            root: null,
            rootMargin: '-150px 0px -50% 0px',
            threshold: 0.1
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.getAttribute('data-section');
                    navItems.forEach(item => {
                        item.classList.remove('active');
                        if (item.getAttribute('data-section') === sectionId) {
                            item.classList.add('active');
                            const parentAccordion = item.closest('.accordion-group');
                            if (parentAccordion) {
                                document.querySelectorAll('.accordion-group').forEach(group => {
                                    group.classList.remove('active');
                                });
                                parentAccordion.classList.add('active');
                            }
                        }
                    });
                    updateProgressBar();
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));

        // Actualizar barra de progreso
        function updateProgressBar() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progressWidth = (scrollTop / docHeight) * 100;
            progress.style.width = `${progressWidth}%`;
        }

        // Actualizar barra de progreso al hacer scroll
        window.addEventListener('scroll', updateProgressBar);

        // Actualización inicial de la barra de progreso
        updateProgressBar();
    });
    
   function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar-left');
    sidebar.classList.toggle('collapsed');
    document.body.classList.toggle('sidebar-collapsed'); // <- esto ajusta el espacio dinámicamente
    }

// TABLA DE COMANDOS ME DO ETC
function showTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-btn');

    contents.forEach(c => c.classList.remove('active'));
    buttons.forEach(b => b.classList.remove('active'));

    document.getElementById(`tab-${tabId}`).classList.add('active');
    document.querySelector(`.tab-btn[onclick="showTab('${tabId}')"]`).classList.add('active');
}
// SIDEBAR SUB MENU
function toggleNormativas() {
    const submenu = document.getElementById("submenu-normativas");
    const icon = document.getElementById("normativas-icon");
    
    submenu.classList.toggle("show");
    
    if (submenu.classList.contains("show")) {
        icon.textContent = "▼";
    } else {
        icon.textContent = "▸";
    }
}
function scrollToSection(sectionId) {
    const targetSection = document.querySelector(`.content-section[data-section="${sectionId}"]`);
    if (targetSection) {
        const headerHeight = 40;
        window.scrollTo({
            top: targetSection.offsetTop - headerHeight,
            behavior: 'smooth'
        });
    }
}
