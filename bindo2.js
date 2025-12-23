// Counter Animation for Statistics
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Add Statistics Section after header
window.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    
    // Create statistics section
    const statsSection = document.createElement('div');
    statsSection.className = 'stats-section';
    statsSection.innerHTML = `
        <div class="stat-box">
            <i class="fas fa-user-graduate"></i>
            <div class="stat-number" data-target="500">0</div>
            <div class="stat-label">Santri Aktif</div>
        </div>
        <div class="stat-box">
            <i class="fas fa-chalkboard-teacher"></i>
            <div class="stat-number" data-target="25">0</div>
            <div class="stat-label">Guru Berpengalaman</div>
        </div>
        <div class="stat-box">
            <i class="fas fa-award"></i>
            <div class="stat-number" data-target="150">0</div>
            <div class="stat-label">Prestasi Dicapai</div>
        </div>
        <div class="stat-box">
            <i class="fas fa-calendar-check"></i>
            <div class="stat-number" data-target="9">0</div>
            <div class="stat-label">Tahun Pengalaman</div>
        </div>
    `;
    
    header.insertAdjacentElement('afterend', statsSection);
    
    // Animate counters when in view
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, 0, target, 2000);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    observer.observe(statsSection);
});

// Interactive Learning Box Click
document.addEventListener('DOMContentLoaded', function() {
    const learningBoxes = document.querySelectorAll('.learning-box');
    
    learningBoxes.forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, index * 100);
        
        box.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showModal(title);
        });
    });
});

// Modal functionality
function showModal(title) {
    const modalContent = {
        'Tata Bahasa': {
            description: 'Pelajari struktur kalimat, kata kerja, kata sifat, dan aturan tata bahasa Indonesia yang benar. Kuasai penggunaan imbuhan, kata majemuk, dan pola kalimat efektif.',
            duration: '12 Minggu',
            level: 'Pemula - Menengah',
            students: '120 Santri'
        },
        'Menulis Kreatif': {
            description: 'Kembangkan kreativitas menulis Anda dengan teknik storytelling, puisi, esai, dan berbagai genre tulisan. Belajar dari karya-karya sastrawan Indonesia.',
            duration: '10 Minggu',
            level: 'Menengah - Lanjutan',
            students: '85 Santri'
        },
        'Percakapan Sehari-hari': {
            description: 'Praktik langsung percakapan dalam berbagai situasi: perkenalan, berbelanja, bertanya arah, dan komunikasi sosial lainnya.',
            duration: '8 Minggu',
            level: 'Pemula',
            students: '150 Santri'
        },
        'Membaca & Pemahaman': {
            description: 'Tingkatkan kemampuan membaca dan memahami teks Indonesia. Belajar teknik membaca cepat, analisis teks, dan pemahaman mendalam.',
            duration: '10 Minggu',
            level: 'Semua Level',
            students: '95 Santri'
        },
        'Sastra Indonesia': {
            description: 'Jelajahi karya sastra Indonesia dari berbagai periode. Pelajari karya Chairil Anwar, Pramoedya Ananta Toer, dan sastrawan kontemporer.',
            duration: '14 Minggu',
            level: 'Menengah - Lanjutan',
            students: '65 Santri'
        },
        'EYD & Ejaan': {
            description: 'Sempurnakan penggunaan Ejaan Yang Disempurnakan (EYD). Pelajari aturan penulisan kata, penggunaan tanda baca, dan penulisan baku.',
            duration: '6 Minggu',
            level: 'Semua Level',
            students: '110 Santri'
        }
    };
    
    const content = modalContent[title] || {};
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h2>${title}</h2>
            <div class="modal-body">
                <p>${content.description}</p>
                <div class="modal-info">
                    <div class="info-item">
                        <i class="fas fa-clock"></i>
                        <span><strong>Durasi:</strong> ${content.duration}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-signal"></i>
                        <span><strong>Level:</strong> ${content.level}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-users"></i>
                        <span><strong>Total:</strong> ${content.students}</span>
                    </div>
                </div>
                <button class="modal-btn">Daftar Sekarang</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => modal.classList.add('show'), 10);
    
    const closeBtn = modal.querySelector('.modal-close');
    const modalBtn = modal.querySelector('.modal-btn');
    
    closeBtn.addEventListener('click', () => closeModal(modal));
    modalBtn.addEventListener('click', () => {
        alert('Terima kasih! Tim kami akan menghubungi Anda segera.');
        closeModal(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
    });
}

function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
}

// Smooth scroll animation
document.addEventListener('DOMContentLoaded', function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.learning-box').forEach(box => {
        observer.observe(box);
    });
});

// Add scroll to top button
window.addEventListener('DOMContentLoaded', function() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-top-btn';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Add floating particles effect
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 5000);
}

setInterval(createParticle, 300);