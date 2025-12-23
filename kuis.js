function showModal(quizName) {
            var modal = document.getElementById('modal');
            var quizNameElement = document.getElementById('quiz-name');
            quizNameElement.textContent = quizName;
            modal.classList.add('active');
        }

        function closeModal() {
            var modal = document.getElementById('modal');
            modal.classList.remove('active');
        }

        document.getElementById('modal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });