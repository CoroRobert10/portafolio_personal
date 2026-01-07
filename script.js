document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Manejar el estado activo de los botones de filtro
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Obtener el filtro (categoría) seleccionado
            const filterValue = button.getAttribute('data-filter');

            // 3. Iterar sobre todos los proyectos y aplicar la lógica de visibilidad
            projectItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                // Si el filtro es 'all' O si la categoría del proyecto coincide con el filtro:
                if (filterValue === 'all' || itemCategory === filterValue) {
                    // Mostrar el proyecto
                    item.classList.remove('hidden');
                } else {
                    // Ocultar el proyecto
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Opcional: Ejecutar el filtro 'all' al cargar la página para mostrar todos inicialmente
    if (document.querySelector('.filter-btn.active')) {
        document.querySelector('.filter-btn.active').click();
    }
});