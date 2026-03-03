// ===========================
// DONUT CHART ANIMATION
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  const charts = document.querySelectorAll('.donut-chart');

  charts.forEach(chart => {
    const percent = parseInt(chart.dataset.percent);
    const color = chart.dataset.color;
    const ring = chart.querySelector('.donut-ring');
    const radius = 50;
    const circumference = 2 * Math.PI * radius;

    ring.style.stroke = color;
    ring.style.strokeDasharray = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference}`;

    // Animate on load
    setTimeout(() => {
      const offset = circumference - (percent / 100) * circumference;
      ring.style.strokeDashoffset = offset;
    }, 300);
  });

  // ===========================
  // NAV ITEM ACTIVE STATE
  // ===========================
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // ===========================
  // TASK CARD MENU TOGGLE
  // ===========================
  const menuBtns = document.querySelectorAll('.task-menu-btn');

  menuBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Simple visual feedback
      btn.style.color = '#333';
      setTimeout(() => {
        btn.style.color = '';
      }, 200);
    });
  });

  // ===========================
  // SEARCH BAR FOCUS ANIMATION
  // ===========================
  const searchInput = document.querySelector('.search-bar input');

  if (searchInput) {
    searchInput.addEventListener('focus', () => {
      searchInput.parentElement.style.borderColor = '#E8505B';
    });

    searchInput.addEventListener('blur', () => {
      searchInput.parentElement.style.borderColor = '#E0E0E0';
    });
  }
});
