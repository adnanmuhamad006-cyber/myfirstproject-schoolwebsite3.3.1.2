 // Progress Bar on Scroll
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('progressBar').style.width = scrolled + '%';
        });

        // Scroll to Top Button
        const scrollToTopBtn = document.getElementById('scrollToTop');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Show notification when clicking links
        function showNotification(title, message) {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.innerHTML = `
                <h4>${title}</h4>
                <p>${message}</p>
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => notification.classList.add('show'), 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 400);
            }, 3000);
        }

        // Add click events to all buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const cardTitle = this.closest('.learning-card').querySelector('h3').textContent;
                showNotification('Membuka Materi', `Sedang membuka ${cardTitle}...`);
                createParticles(e);
            });
        });

        // Create particle effect on click
        function createParticles(e) {
            const particles = ['✨', '⭐', '💫', '🌟', '📚'];
            const numParticles = 8;
            
            for (let i = 0; i < numParticles; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.textContent = particles[Math.floor(Math.random() * particles.length)];
                particle.style.left = e.pageX + 'px';
                particle.style.top = e.pageY + 'px';
                
                document.body.appendChild(particle);
                
                const angle = (Math.PI * 2 * i) / numParticles;
                const velocity = 100;
                const vx = Math.cos(angle) * velocity;
                const vy = Math.sin(angle) * velocity;
                
                let opacity = 1;
                let posX = e.pageX;
                let posY = e.pageY;
                
                const animate = () => {
                    opacity -= 0.02;
                    posX += vx * 0.02;
                    posY += vy * 0.02;
                    
                    particle.style.opacity = opacity;
                    particle.style.left = posX + 'px';
                    particle.style.top = posY + 'px';
                    
                    if (opacity > 0) {
                        requestAnimationFrame(animate);
                    } else {
                        particle.remove();
                    }
                };
                
                animate();
            }
        }

        // Animate cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideUp 0.6s ease-out';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.class-section').forEach(section => {
            observer.observe(section);
        });

        // Add hover sound effect simulation (visual feedback)
        document.querySelectorAll('.learning-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            });
        });

        // Typing effect for welcome message
        const welcomeText = document.querySelector('.welcome-section p');
        const originalText = welcomeText.textContent;
        welcomeText.textContent = '';
        let charIndex = 0;

        function typeWriter() {
            if (charIndex < originalText.length) {
                welcomeText.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 30);
            }
        }

        // Start typing effect after page load
        window.addEventListener('load', () => {
            setTimeout(typeWriter, 500);
        });

        // Add ripple effect on card click
        document.querySelectorAll('.learning-card').forEach(card => {
            card.addEventListener('click', function(e) {
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(102, 126, 234, 0.3)';
                ripple.style.width = ripple.style.height = '10px';
                ripple.style.left = e.offsetX + 'px';
                ripple.style.top = e.offsetY + 'px';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s ease-out';
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(40);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Count animation for class headers
        document.querySelectorAll('.class-header h2').forEach(header => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            entry.target.style.transform = 'scale(1)';
                        }, 300);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(header);
        });

        // Add interactive hover tooltips
        document.querySelectorAll('.learning-card').forEach(card => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = 'Klik untuk membuka materi';
            card.style.position = 'relative';
            card.appendChild(tooltip);
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                tooltip.style.left = (e.clientX - rect.left) + 'px';
                tooltip.style.top = (e.clientY - rect.top - 40) + 'px';
            });
        });

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Welcome animation on load
        window.addEventListener('load', () => {
            const welcome = document.querySelector('.welcome-section');
            welcome.style.transform = 'scale(0.9)';
            welcome.style.opacity = '0';
            
            setTimeout(() => {
                welcome.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                welcome.style.transform = 'scale(1)';
                welcome.style.opacity = '1';
            }, 100);
        });