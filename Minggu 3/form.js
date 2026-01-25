// Ambil elemen form dan div pesan
const form = document.getElementById("myForm");
const welcomeDiv = document.getElementById("welcomeMessage");
const userNameSpan = document.getElementById("userName");
const userAgeSpan = document.getElementById("userAge");

// Saat form disubmit
form.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah refresh halaman

  // Ambil nilai dari input
  const nama = document.getElementById("nama").value.trim();
  const umur = document.getElementById("umur").value;

  // Validasi sederhana (opsional tapi bagus)
  if (nama === "" || umur === "") {
    alert("Isi nama dan umur dulu ya!");
    return;
  }

  // Tampilkan pesan selamat datang
  userNameSpan.textContent = nama;
  userAgeSpan.textContent = umur;

  welcomeDiv.classList.remove("hidden");
  welcomeDiv.classList.add("show");

  // Optional: Kosongkan form setelah submit
  form.reset();
});
