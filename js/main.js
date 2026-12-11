document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializar Iconos Lucide y Animaciones AOS
  lucide.createIcons();
  AOS.init({ duration: 650, once: true, offset: 60 });

  // 2. Menú Responsive Móvil
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Cerrar menú móvil al hacer clic en enlace
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  });

  // 3. Barra de Progreso de Lectura & ScrollSpy en Navegación
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const progressBar = document.getElementById('reading-progress');

  window.addEventListener('scroll', () => {
    // Progreso de lectura
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    if (progressBar) progressBar.style.width = `${scrollPercent}%`;

    // ScrollSpy activo
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });

  // 4. Sistema de Pestañas en Diagnóstico Estratégico (Sección 02)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById(btn.getAttribute('data-tab'));
      if (target) target.classList.add('active');
    });
  });

  // 5. Filtro Interactivo en Balanced Scorecard (Sección 09)
  const filterBtns = document.querySelectorAll('.bsc-filter-btn');
  const bscRows = document.querySelectorAll('#bsc-table tbody tr');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      bscRows.forEach(row => {
        if (filter === 'all' || row.getAttribute('data-persp') === filter) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
});