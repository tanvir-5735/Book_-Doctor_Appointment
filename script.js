function selectDoctor(card, doctorName) {
            document.querySelectorAll('.doctor-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            document.getElementById('selectedDoctor').value = doctorName;
        }
