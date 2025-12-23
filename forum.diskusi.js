const pengajarData = [
            { id: 1, nama: 'Ustadz Ahmad Fauzi', mataPelajaran: 'Fiqih', avatar: '👨‍🏫', status: 'online', lastMsg: 'Baik, silakan dipelajari dulu' },
            { id: 2, nama: 'Ustadzah Fatimah', mataPelajaran: 'Al-Quran & Tajwid', avatar: '👩‍🏫', status: 'online', lastMsg: 'Besok kita lanjutkan' },
            { id: 3, nama: 'Ustadz Muhammad Rizki', mataPelajaran: 'Hadits', avatar: '👨‍💼', status: 'offline', lastMsg: 'Terima kasih atas pertanyaannya' },
            { id: 4, nama: 'Ustadz Abdullah', mataPelajaran: 'Tafsir', avatar: '👨‍🎓', status: 'online', lastMsg: 'Insya Allah kita bahas minggu depan' },
            { id: 5, nama: 'Ustadzah Aisyah', mataPelajaran: 'Akhlak & Tasawuf', avatar: '👩‍💼', status: 'online', lastMsg: 'Semangat belajarnya ya' },
            { id: 6, nama: 'Ustadz Yusuf', mataPelajaran: 'Bahasa Arab', avatar: '👨‍🏫', status: 'offline', lastMsg: 'Hafalkan mufrodatnya dulu' },
            { id: 7, nama: 'Ustadzah Khadijah', mataPelajaran: 'Sejarah Islam', avatar: '👩‍🎓', status: 'online', lastMsg: 'Referensinya sudah saya kirim' },
            { id: 8, nama: 'Ustadz Ibrahim', mataPelajaran: 'Ushul Fiqih', avatar: '👨‍💼', status: 'offline', lastMsg: 'Nanti kita diskusi lebih lanjut' },
            { id: 9, nama: 'Ustadzah Maryam', mataPelajaran: 'Nahwu & Shorof', avatar: '👩‍🏫', status: 'online', lastMsg: 'Coba kerjakan latihan dulu' },
            { id: 10, nama: 'Ustadz Umar', mataPelajaran: 'Aqidah', avatar: '👨‍🎓', status: 'online', lastMsg: 'Jazakallah khair' }
        ];

        let currentPengajar = pengajarData[0];
        let messages = {};

        // Initialize messages
        pengajarData.forEach(p => {
            messages[p.id] = [
                {
                    sender: 'pengajar',
                    text: `Assalamu'alaikum, saya ${p.nama}. Ada yang bisa saya bantu tentang ${p.mataPelajaran}?`,
                    time: '09:00'
                }
            ];
        });

        // Render daftar pengajar
        function renderPengajarList(filterText = '') {
            const pengajarList = document.getElementById('pengajarList');
            const filtered = pengajarData.filter(p => 
                p.nama.toLowerCase().includes(filterText.toLowerCase()) ||
                p.mataPelajaran.toLowerCase().includes(filterText.toLowerCase())
            );

            pengajarList.innerHTML = filtered.map(p => `
                <div class="pengajar-item ${currentPengajar.id === p.id ? 'active' : ''}" onclick="selectPengajar(${p.id})">
                    <div class="avatar">
                        ${p.avatar}
                        <div class="status-dot ${p.status}"></div>
                    </div>
                    <div class="pengajar-info">
                        <div class="pengajar-name">${p.nama}</div>
                        <div class="pengajar-subject">${p.mataPelajaran}</div>
                        <div class="last-message">${p.lastMsg}</div>
                    </div>
                </div>
            `).join('');
        }

        // Select pengajar
        function selectPengajar(id) {
            currentPengajar = pengajarData.find(p => p.id === id);
            document.getElementById('chatHeaderAvatar').textContent = currentPengajar.avatar;
            document.getElementById('chatHeaderName').textContent = currentPengajar.nama;
            document.getElementById('chatHeaderSubject').textContent = currentPengajar.mataPelajaran;
            
            renderPengajarList();
            renderMessages();
        }

        // Render messages
        function renderMessages() {
            const messagesArea = document.getElementById('messagesArea');
            const chatMessages = messages[currentPengajar.id] || [];
            
            messagesArea.innerHTML = chatMessages.map(msg => `
                <div class="message ${msg.sender}">
                    <div class="message-bubble">
                        <div class="message-text">${msg.text}</div>
                        <div class="message-time">${msg.time}</div>
                    </div>
                </div>
            `).join('');

            messagesArea.scrollTop = messagesArea.scrollHeight;
        }

        // Send message
        function sendMessage() {
            const input = document.getElementById('messageInput');
            const text = input.value.trim();
            
            if (text === '') return;

            const now = new Date();
            const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

            messages[currentPengajar.id].push({
                sender: 'santri',
                text: text,
                time: time
            });

            input.value = '';
            renderMessages();

            // Auto reply
            setTimeout(() => {
                const replies = [
                    'Terima kasih atas pertanyaannya. Saya akan menjawab secepatnya.',
                    'Baik, pertanyaan yang bagus. Mari kita bahas.',
                    'Insya Allah saya akan jelaskan dengan detail.',
                    'Silakan tunggu sebentar, saya akan jawab.'
                ];
                const randomReply = replies[Math.floor(Math.random() * replies.length)];

                messages[currentPengajar.id].push({
                    sender: 'pengajar',
                    text: randomReply,
                    time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
                });
                renderMessages();
            }, 1000);
        }

        // Event listeners
        document.getElementById('searchInput').addEventListener('input', (e) => {
            renderPengajarList(e.target.value);
        });

        document.getElementById('sendButton').addEventListener('click', sendMessage);

        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Initial render
        renderPengajarList();
        renderMessages();