function toggleMode() {
  document.body.classList.toggle("light-mode");

  let btn = document.getElementById("modeBtn");

  if (document.body.classList.contains("light-mode")) {
    btn.innerHTML = "☀️ Light";
  } else {
    btn.innerHTML = "🌙 Dark";
  }
}

function changeProject(id) {

  const carousel = document.getElementById("carouselContent");
  const title = document.getElementById("mainTitle");
  const desc = document.getElementById("mainDesc");
  const tech = document.getElementById("mainTech");

  let images = [];
  let techList = [];

  if (id === 1) {
    images = ["projek1.png", "jemuran.jpeg", "jemuranrakit.png"];
    title.innerText = "Jemuran Otomatis";
    desc.innerText = "Menutup saat hujan dan membuka saat cerah.";
    techList = ["🔧 Arduino", "🌧 Sensor Hujan", "⚡ Motor DC"];
  } else if (id === 2) {
    images = [ "edukasi.png", "kodingedukasi.png"];
    title.innerText = "Aplikasi Edukasi";
    desc.innerText = "Aplikasi belajar angka untuk anak usia 3–6 tahun.";
    techList = ["MITAPP Inventor", "📱 Android"];
  } else if (id === 3) {
    images = ["kodingdb.png", "db.png"];
    title.innerText = "Project Kelompok";
    desc.innerText = "Project kelompok berbasis web.";
    techList = ["⚙️ Laravel", "🗄 MySQL"];
  }

  // slider
  carousel.innerHTML = "";
  images.forEach((img, i) => {
    carousel.innerHTML += `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <img src="${img}" class="d-block w-100">
      </div>
    `;
  });

  // reset carousel
  let carouselElement = document.getElementById("mainCarousel");
  new bootstrap.Carousel(carouselElement);

  // tech
  tech.innerHTML = "";
  techList.forEach(t => {
    tech.innerHTML += `<li>${t}</li>`;
  });
}

// load awal
changeProject(1);