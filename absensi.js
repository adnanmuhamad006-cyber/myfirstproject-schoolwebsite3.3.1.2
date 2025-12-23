 // Animasi tambahan untuk interaktivitas
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });

            // Mencegah default action jika href masih #
            btn.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#') {
                    e.preventDefault();
                    alert('Silakan ubah href dengan URL halaman tujuan Anda!');
                }
            });
        });

        // Random position untuk bintang
        document.addEventListener('DOMContentLoaded', function() {
            const stars = document.querySelectorAll('.star');
            stars.forEach(star => {
                const delay = Math.random() * 2;
                star.style.animationDelay = delay + 's';
            });
        });

        // Efek parallax ringan pada karakter
        document.addEventListener('mousemove', function(e) {
            const characters = document.querySelectorAll('.character');
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            characters.forEach((char, index) => {
                const speed = (index + 1) * 5;
                const x = (mouseX - 0.5) * speed;
                const y = (mouseY - 0.5) * speed;
                char.style.transform = `translate(${x}px, ${y}px)`;
            });
        });