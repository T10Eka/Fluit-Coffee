// Konfigurasi Nomor WhatsApp
const waNumber = "6289518164951"; 

// Fungsi untuk tombol pemesanan di bagian Menu
function orderKopi(namaKopi, harga) {
    const message = `Halo Fluit Coffee, saya ingin memesan:\n\n*${namaKopi}* (${harga})\n\nApakah stoknya masih tersedia untuk Pre-Order?`;
    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
}

// Fungsi untuk tombol kontak di bagian bawah
function hubungiWA() {
    const message = `Halo Mas Agung / Fluit Coffee, saya ingin Pre-Order kopi botolnya.`;
    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
}

// Fitur Hamburger Menu untuk Mobile (HP)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

// Toggle menu saat ikon hamburger diklik
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Tutup menu otomatis saat salah satu link diklik (di HP)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});