let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menu && navbar) {
    menu.onclick = () => {
        menu.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

window.onscroll = () => {
    if (menu && navbar) {
        menu.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

document.addEventListener('DOMContentLoaded', function() {
    
    const welcomeMessageContainer = document.getElementById('welcome-message');
    if (welcomeMessageContainer) {
        const userName = prompt("Selamat Datang! Silakan masukkan nama Anda:");
        
        if (userName && userName.trim() !== "") {
            welcomeMessageContainer.textContent = `Hai ${userName}, Welcome To website Eva Fadillah`;
        } else {
            welcomeMessageContainer.textContent = `Welcome To website Eva Fadillah`;
        }
    }

    const contactForm = document.getElementById('contact-form');
    const resultContainer = document.getElementById('form-result-container');

    if (contactForm && resultContainer) {
        contactForm.addEventListener('submit', function(event) {

            event.preventDefault();
    
            const fullName = document.getElementById('fullName').value;
            const tglLahir = document.getElementById('tglLahir').value;
        
            const jenisKelaminInput = document.querySelector('input[name="jenisKelamin"]:checked');
            const jenisKelamin = jenisKelaminInput ? jenisKelaminInput.value : 'Tidak dipilih';
    
            const message = document.getElementById('message').value;
    
            const resultHTML = `
                <div class="result-box">
                    <h3 style="margin-top: 1rem; color: #007f73;">Pesan Terkirim (Tampilan Hasil)</h3>
                    <p><strong>Nama Lengkap:</strong> ${fullName}</p>
                    <p><strong>Tanggal Lahir:</strong> ${tglLahir}</p>
                    <p><strong>Jenis Kelamin:</strong> ${jenisKelamin}</p>
                    <p><strong>Pesan:</strong> ${message}</p>
                </div>
            `;
    
            resultContainer.innerHTML = resultHTML;
            resultContainer.style.display = 'block'; 
        
            contactForm.reset();
        });
    }
});

