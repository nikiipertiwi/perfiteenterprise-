// Toggle menu mobile
const menuBtn = document.getElementById('menuBtn');
const navList = document.getElementById('navList');

if (menuBtn && navList) {
  menuBtn.addEventListener('click', () => {
    navList.classList.toggle('show');
  });
}

// Efek animasi saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");
  body.classList.add("fade");
  setTimeout(() => {
    body.classList.add("show");
  }, 50);
});

// Fungsi kontak
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !contact) {
    alert('Mohon isi nama dan kontak.');
    return;
  }

  alert(`Terima kasih, ${name}! Pesan Anda telah diterima. Kami akan menghubungi: ${contact}`);
  e.target.reset();
}

