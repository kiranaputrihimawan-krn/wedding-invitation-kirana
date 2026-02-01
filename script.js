document.addEventListener("DOMContentLoaded", () => {

  const openBtn = document.getElementById("open-invitation");
  const cover = document.getElementById("cover");
  const invitation = document.getElementById("invitation");

  const music = document.getElementById("bg-music");
  const toggle = document.getElementById("music-toggle");
  let playing = false;

  openBtn.addEventListener("click", () => {
    cover.style.display = "none";
    invitation.classList.remove("hidden");

    music.play();
    playing = true;
    toggle.textContent = "❚❚";
  });

  toggle.addEventListener("click", () => {
    if (playing) {
      music.pause();
      toggle.textContent = "▶";
    } else {
      music.play();
      toggle.textContent = "❚❚";
    }
    playing = !playing;
  });

  document.querySelectorAll(".bride-photo").forEach(img => {
    img.addEventListener("click", () => {
      img.classList.toggle("active");
    });
  });

});

function copyRek() {
  navigator.clipboard.writeText("1234567890");
  alert("Nomor rekening disalin");
}

const animated = document.querySelectorAll('.animate');

window.addEventListener('scroll', () => {
  animated.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (pos < screen - 100) {
      el.classList.add('show');
    }
  });
});

const container = document.createElement("div");
  container.className = "falling-flowers";
  document.body.appendChild(container);

  const flowers = ["🌼✨💸"];

  function createFlower() {
    const flower = document.createElement("div");
    flower.className = "flower";

    const sizeClass = ["small", "medium", "large"];
    flower.classList.add(sizeClass[Math.floor(Math.random() * 3)]);

    flower.textContent = flowers[0];
    flower.style.left = Math.random() * 100 + "vw";

    container.appendChild(flower);
    setTimeout(() => flower.remove(), 20000);
  }

  setInterval(createFlower, 600);

  const animatedElements = document.querySelectorAll('.animate');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.3
});

animatedElements.forEach(el => observer.observe(el));

const weddingDate = new Date("februari 14, 2026 08:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

function copyRek(btn) {
  navigator.clipboard.writeText("1234567890");

  btn.classList.add("copied");
  btn.querySelector(".text").innerText = "Tersalin!";
  btn.querySelector(".icon").innerText = "✅";

  setTimeout(() => {
    btn.classList.remove("copied");
    btn.querySelector(".text").innerText = "Salin No Rekening";
    btn.querySelector(".icon").innerText = "📋";
  }, 2000);
}

function handleRSVP() {
  const rsvp = document.querySelector(".rsvp-select").value;
  const msg = document.getElementById("rsvp-message");

  if (!rsvp) {
    alert("Silakan pilih konfirmasi kehadiran terlebih dahulu");
    return;
  }

  // JIKA HADIR → PINDAH KE GOOGLE FORM
  if (rsvp === "Hadir") {
    const formURL =
      "https://docs.google.com/forms/d/e/1FAIpQLScNnoA0ELczTqdXvaT5vtav6CKcm9xTSRKDEFTr3YbHERYMeg/viewform?usp=publish-editor";

    window.open(formURL, "_blank");
    return;
  }

  // JIKA TIDAK HADIR → PESAN SAJA
  msg.classList.remove("hidden");
  msg.innerHTML = `
    Terima kasih atas konfirmasinya 🤍<br>
    Doa dan perhatian Anda sangat berarti bagi kami.
  `;
}

// Fungsi untuk membuat file .ics
function generateICS() {
  // Format tanggal: YYYYMMDDTHHmmss
  const startDate = '20251228T153000'; // 14 Feb 2026, 08.30
  const endDate = '20251228T170000';   // 14 Feb 2026, 10.00
  const resepsiStart = '20251228T190000'; // 14 Feb 2026, 11.00
  const resepsiEnd = '20251228T210000';   // 14 Feb 2026, 21:00
  
  // Data acara
  const eventData = {
    title: 'Akad Nikah & Resepsi Luke & Kirana',
    description: 'Pernikahan Luke Peemsan & Kirana Putri\n\nAkad Nikah: 15:30 - 17:00 WIB\nResepsi: 19:00 - 21:00 WIB\n\nLokasi: Masjid Shodri Asshiddiq, Jl. Dr. Sumarno RT 7/RW 4, Penggilingan, Cakung, Jakarta Timur',
    location: 'Masjid Shodri Asshiddiq, Jl. Dr. Sumarno RT 7/RW 4, Penggilingan, Cakung, Jakarta Timur',
    startTime: startDate,
    endTime: endDate,
    resepsiStart: resepsiStart,
    resepsiEnd: resepsiEnd
  };
  
  // Membuat konten .ics
  const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
CALSCALE:GREGORIAN
PRODID:-//Luke & Kirana Wedding//ID
BEGIN:VEVENT
SUMMARY:${eventData.title}
DESCRIPTION:${eventData.description}
LOCATION:${eventData.location}
DTSTART:${eventData.startTime}
DTEND:${eventData.endTime}
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
UID:${Date.now()}@lukekirana.wedding
END:VEVENT
BEGIN:VEVENT
SUMMARY:Resepsi Pernikahan Luke & Kirana
DESCRIPTION:Acara resepsi pernikahan Luke Peemsan & Kirana Putri
LOCATION:${eventData.location}
DTSTART:${eventData.resepsiStart}
DTEND:${eventData.resepsiEnd}
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
UID:${Date.now() + 1}@lukekirana.wedding
END:VEVENT
END:VCALENDAR
  `.trim();
  
  return icsContent;
}

// Fungsi untuk download file .ics
function downloadICS() {
  const icsContent = generateICS();
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  
  // Buat link untuk download
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pernikahan_Luke_Kirana.ics';
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  
  // Cleanup
  setTimeout(() => {
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Tampilkan notifikasi
    showNotification('Undangan berhasil disimpan ke kalender!');
  }, 100);
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message) {
  // Hapus notifikasi sebelumnya jika ada
  const existingNotif = document.querySelector('.calendar-notification');
  if (existingNotif) {
    existingNotif.remove();
  }
  
  // Buat elemen notifikasi
  const notif = document.createElement('div');
  notif.className = 'calendar-notification';
  notif.innerHTML = `
    <div class="notif-content">
      <span>✅</span>
      <p>${message}</p>
    </div>
  `;
  
  // Tambahkan ke body
  document.body.appendChild(notif);
  
  // Hapus setelah 3 detik
  setTimeout(() => {
    if (notif.parentNode) {
      notif.remove();
    }
  }, 3000);
}

// Event listener untuk tombol kalender
document.addEventListener('DOMContentLoaded', function() {
  const calendarBtn = document.getElementById('save-to-calendar');
  if (calendarBtn) {
    calendarBtn.addEventListener('click', function(e) {
      e.preventDefault();
      downloadICS();
    });
  }
});