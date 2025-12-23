function showMenu() {
            document.getElementById("navLinks").classList.add("active");
        }

        function hideMenu() {
            document.getElementById("navLinks").classList.remove("active");
        }

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hideMenu();
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Add intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all cards
        document.querySelectorAll('.about-col, .ex-school-col, .study-col').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });


        const subjectDetails = {
            'bahasa-indonesia': {
                title: 'Bahasa Indonesia',
                description: 'Mata pelajaran Bahasa Indonesia adalah fondasi komunikasi yang efektif dan pemahaman budaya bangsa.',
                content: `
                    <h3>Materi Pembelajaran:</h3>
                    <ul>
                        <li>Tata Bahasa Indonesia dan Ejaan Yang Disempurnakan (EYD)</li>
                        <li>Sastra Indonesia (Puisi, Prosa, Drama)</li>
                        <li>Keterampilan Menulis (Karangan, Esai, Artikel)</li>
                        <li>Keterampilan Berbicara dan Presentasi</li>
                        <li>Analisis Teks dan Kritik Sastra</li>
                        <li>Bahasa Indonesia dalam Konteks Akademik dan Profesional</li>
                    </ul>
                    <h3>Manfaat:</h3>
                    <p>Siswa akan mampu berkomunikasi dengan baik dalam bahasa Indonesia, mengapresiasi karya sastra, dan menggunakan bahasa sebagai alat untuk berpikir kritis dan kreatif. Kemampuan ini sangat penting untuk kesuksesan di berbagai bidang karir.</p>
                `
            },
            'quizz': {
                
            }
        };

        function openModal(subject) {
            const modal = document.getElementById('subjectModal');
            const modalBody = document.getElementById('modalBody');
            const details = subjectDetails[subject];
            
            modalBody.innerHTML = `
                <h2><i class="fas fa-graduation-cap"></i> ${details.title}</h2>
                <p style="font-weight: 500; color: #667eea; margin-bottom: 20px;">${details.description}</p>
                ${details.content}
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            const modal = document.getElementById('subjectModal');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        window.onclick = function(event) {
            const modal = document.getElementById('subjectModal');
            if (event.target == modal) {
                closeModal();
            }
        }

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });

        // Send email function //

        function sendEmail() {
            let parms = {
                name : document.getElementById("name").value,
                email : document.getElementById("email").value,
                message : document.getElementById("message").value,
            };
            emailjs.send("service_3gmo9o8", "template_nx76uz7", parms)
                .then(function(response) {
                    alert('Email was sent successfully');
                }, function(error) {
                    alert('Failed to send email');
                    console.error('EmailJS error:', error);
                });
        }
    