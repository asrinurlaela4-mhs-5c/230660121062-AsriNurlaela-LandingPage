document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    // 1. Fitur: Toggle menu responsif
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // 2. Fitur: Tutup menu ketika salah satu link diklik (khusus untuk mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Cek apakah menu sedang aktif (terbuka di mobile)
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // 3. Fitur Tambahan (Opsional): Animasi fade-in sederhana pada Hero
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = 0;
    setTimeout(() => {
        heroContent.style.transition = 'opacity 1.5s ease-out';
        heroContent.style.opacity = 1;
    }, 500);
});