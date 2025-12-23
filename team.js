 // Add hover sound effect simulation
        const cards = document.querySelectorAll('.leader-card, .member-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            });

            // Add click interaction
            card.addEventListener('click', function() {
                const name = this.querySelector('.card-name').textContent;
                const role = this.querySelector('.card-role').textContent;
                
                // Create a ripple effect
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.background = 'rgba(0, 255, 255, 0.6)';
                ripple.style.borderRadius = '50%';
                ripple.style.transform = 'translate(-50%, -50%)';
                ripple.style.pointerEvents = 'none';
                ripple.style.animation = 'rippleEffect 0.6s ease-out';
                
                const rect = this.getBoundingClientRect();
                ripple.style.left = '50%';
                ripple.style.top = '50%';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add CSS animation for ripple
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rippleEffect {
                to {
                    width: 500px;
                    height: 500px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);