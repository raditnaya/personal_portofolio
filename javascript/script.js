// deklarasi elemen dom

// menu tarik-turun
const select = document.getElementById("select");
// end menu tarik-turun

// menutup ketika di luar menu tarik-turun
const opsiTema = document.getElementById("opsi-tema");
// end menutup ketika di luar menu tari-turun

// mode terang
const temaSun = document.getElementById("tema-sun");
// end mode terang

// mode gelap
const temaMoon = document.getElementById("tema-moon");
// end mode gelap

// mode bawaan
const temaSystem = document.getElementById("tema-system");
// end mode bawaan

// perubahan ketika klik navbar
const navbarA = document.querySelectorAll("#navbarA a");
// end perubahan ketika klik navbar

// scroll
const profilImg = document.querySelector("#profilImg");
const aboutMe = document.querySelector("#aboutMe");
const aboutI = document.querySelector("#aboutI");
const skill = document.querySelector("#skillPemrograman");
const skillPemrograman = document.querySelector("#bahasaPemrograman");
const projek = document.querySelector("#projek");
const judulContact = document.querySelector("#judulContact");
const judulEmail = document.querySelector("#judulEmail");
const email = document.querySelector("#email");
const judulPesan = document.querySelector("#judulPesan");
const pesan = document.querySelector("#pesan");
const kirimEmail = document.querySelector("#kirimEmail");
// end scroll

// animasi ketikan
const tentang = document.getElementById("aboutI");
// end animasi ketikan

// tab bahasa pemrograman
const tabSkill = document.querySelectorAll(".tab");
// end tab bahasa pemrograman

// notif email
const notifEmail = document.getElementById("notifEmail");
const formEmail = document.getElementById("formEmail");
// end notif email

// end deklarasi elemen dom

// menu tarik-turun
select.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = opsiTema.classList.toggle("tampil");
  select.classList.toggle("active", isOpen);
  select.setAttribute("aria-expanded", isOpen);
});
// end menu tarik-turun

// menutup ketika di luar menu tarik-turun
document.addEventListener("click", (e) => {
  if (!opsiTema.contains(e.target) && !select.contains(e.target)) {
    opsiTema.classList.remove("tampil");
    select.classList.remove("active");
    select.setAttribute("aria-expanded", "false");
  }
});
// end menutup ketika di luar menu tari-turun

// mode terang
temaSun.addEventListener("click", () => {
  document.body.classList.remove("dark-theme");
  opsiTema.classList.remove("tampil");
  select.classList.remove("active");
  select.setAttribute("aria-expanded", "false");
});
// end mode terang

// mode gelap
temaMoon.addEventListener("click", () => {
  document.body.classList.add("dark-theme");
  opsiTema.classList.remove("tampil");
  select.classList.remove("active");
  select.setAttribute("aria-expanded", "false");
});
// end mode gelap

// mode bawaan
temaSystem.addEventListener("click", () => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (prefersDark) {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }

  opsiTema.classList.remove("tampil");
  select.classList.remove("active");
  select.setAttribute("aria-expanded", "false");
});
// end mode bawaan

// perubahan ketika klik navbar
navbarA.forEach((link) => {
  link.addEventListener("click", function () {
    // hapus class active dari semua menu
    navbarA.forEach((item) => item.classList.remove("active"));
    // end hapus class active dari semua menu

    // tambah class active ke menu yang baru saja di klik
    this.classList.add("active");
    // end tambah class active ke menu yang baru saja di klik
  });
});
// end perubahan ketika klik navbar

// scroll
const scrollImg = {
  root: null,
  rootMargin: "0px",
  threshold: 0,
};

const penjagaScroll = new IntersectionObserver((item) => {
  item.forEach((subjek) => {
    if (subjek.isIntersecting) {
      subjek.target.classList.remove("hilang-scroll");
      subjek.target.classList.add("tampil-scroll");
    } else {
      subjek.target.classList.add("hilang-scroll");
      subjek.target.classList.remove("tampil-scroll");
    }
  });
}, scrollImg);

document
  .querySelectorAll(" #aboutMe, #skillPemrograman, #bahasaPemrograman, #tabSkill, #projek, .daftar-projek, .kartu-projek, #judulContact, #judulEmail, #email, #judulPesan, #pesan, #kirimEmail, .link-halaman-projek")
  .forEach((elemen) => {
    penjagaScroll.observe(elemen);
  });

// end scroll

// animasi ketikan
const halo = "Halo";
const sapaanHtml = ` <img src="./img/waving-hand.webp" alt="emoji melambai-lambai" class="emoji-melambai-lambai" width="32" height="32" />`;
const deskripsiSaya =
  " Saya Naya, seorang siswa PPLG dari SMKN 2 Magelang yang memiliki ketertarikan besar dalam dunia pengembangan perangkat lunak. Saat ini saya menguasai beberapa teknologi web dasar dan terus menantang diri untuk mempelajari bahasa pemrograman baru guna memperluas keahlian saya.";

let indeksHalo = 0;
let indeksDeskripsiSaya = 0;

const kecepatanHalo = 120;
const kecepatanDeskripsi = 35;
const ketikanPerHuruf = 100;

function ketikHalo() {
  if (indeksHalo < halo.length) {
    tentang.innerHTML = `<span class="besar-kata kursor-teks">${halo.substring(0, indeksHalo + 1)}</span>`;
    indeksHalo++;
    setTimeout(ketikHalo, kecepatanHalo);
  } else {
    tentang.innerHTML = `<span class="besar-kata" id="besar-kata">Halo ${sapaanHtml}</span><span id="teksDeskripsi" class="kursor-teks"></span>`;
    setTimeout(ketikDeskripsiSaya, kecepatanDeskripsi);
  }
}

function ketikDeskripsiSaya() {
  const teksDeskripsi = document.getElementById("teksDeskripsi");
  if (indeksDeskripsiSaya < deskripsiSaya.length) {
    teksDeskripsi.append(deskripsiSaya.charAt(indeksDeskripsiSaya));
    indeksDeskripsiSaya++;
    setTimeout(ketikDeskripsiSaya, kecepatanDeskripsi);
  }
}

// Jalankan saat halaman web selesai dimuat
window.addEventListener("DOMContentLoaded", ketikHalo);
// end Jalankan saat halaman web selesai dimuat

// end animasi ketikan

// tab bahasa pemrograman
const tab = document.querySelectorAll(".tab");
const gambarSkill = document.querySelectorAll(".bahasa-pemrograman-img");

tab.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    tab.forEach((button) => button.classList.remove("active"));
    tombol.classList.add("active");

    const kategoriDipilih = tombol.getAttribute("data-kategori");

    gambarSkill.forEach((gambar) => {
      const kategoriGambar = gambar.getAttribute("data-kategori");

      if (kategoriDipilih === "semua" || kategoriGambar === kategoriDipilih) {
        gambar.classList.remove("sembunyi");
      } else {
        gambar.classList.add("sembunyi");
      }
    });

    const posisiSkill = document.getElementById("bahasaPemrograman");
    if (posisiSkill) {
      posisiSkill.scrollTop = 0;
    }
  });
});
// end tab bahasa pemrograman

// notif email
formEmail.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(formEmail);

  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString(),
  })
    .then(() => {
      notifEmail.style.display = "block";
      formEmail.reset();

      setTimeout(() => {
        notifEmail.style.display = "none";
      }, 4000);
    })
    .catch((error) => {
      alert("Gagal mengirim email. Silakan coba lagi nanti.");
    });
});
// end notif email

// animasi img & kalimat about 
let sudahDiScroll = false;
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) sudahDiScroll = true;
}, { passive: true });

const observerAtas = new IntersectionObserver((items) => {
  items.forEach((subjek) => {
    if (!sudahDiScroll) return;

    if (subjek.isIntersecting) {
      subjek.target.classList.add("animasi-atas");
    } else {
      subjek.target.classList.remove("animasi-atas");
    }
  });
}, scrollImg);

document.querySelectorAll("#profilImg, #aboutI").forEach((el) => { observerAtas.observe(el);
});
// end animasi img & kalimat about
