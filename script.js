let score = 0;
let index = 0;
let timeLeft = 60; // 1 menit
let lives = 5;     // 5 nyawa
let timer;

const questions = [
  // ===== HTML =====
  { question: "Apa fungsi utama HTML?", options: ["Mengatur database", "Mengatur logika", "Membuat struktur halaman web", "Mengatur server"], answer: 2 },
  { question: "Tag untuk membuat paragraf adalah?", options: ["div", "p", "br", "h1"], answer: 1 },
  { question: "Tag untuk membuat judul terbesar adalah?", options: ["h6", "head", "h1", "title"], answer: 2 },
  { question: "Tag untuk menampilkan gambar adalah?", options: ["image", "img", "src", "picture"], answer: 1 },
  { question: "Atribut untuk menentukan alamat link adalah?", options: ["src", "href", "link", "url"], answer: 1 },
  { question: "Tag untuk membuat tabel adalah?", options: ["table", "tab", "tr", "td"], answer: 0 },
  { question: "Tag untuk membuat baris pada tabel?", options: ["td", "th", "tr", "table"], answer: 2 },
  { question: "Tag untuk membuat kolom judul tabel?", options: ["td", "th", "row", "table"], answer: 1 },
  { question: "Tag untuk membuat form adalah?", options: ["input", "form", "table", "action"], answer: 1 },
  { question: "Tag untuk input teks adalah?", options: ["text", "input", "textarea", "label"], answer: 1 },

  // ===== CSS =====
  { question: "CSS digunakan untuk?", options: ["Logika program", "Struktur web", "Desain tampilan", "Database"], answer: 2 },
  { question: "Kepanjangan dari CSS adalah?", options: ["Creative Style Sheet", "Cascading Style Sheet", "Computer Style Sheet", "Color Style Sheet"], answer: 1 },
  { question: "Selector class pada CSS menggunakan simbol?", options: ["#", ".", "*", "@"], answer: 1 },
  { question: "Selector id pada CSS menggunakan simbol?", options: [".", "*", "#", "@"], answer: 2 },
  { question: "Properti CSS untuk mengubah warna teks?", options: ["background", "font", "color", "text-style"], answer: 2 },
  { question: "Properti CSS untuk mengatur ukuran teks?", options: ["font-style", "font-size", "text-size", "size"], answer: 1 },
  { question: "Properti CSS untuk jarak bagian dalam elemen?", options: ["margin", "border", "padding", "spacing"], answer: 2 },
  { question: "Properti CSS untuk jarak luar elemen?", options: ["padding", "margin", "border", "space"], answer: 1 },
  { question: "Ekstensi file CSS eksternal adalah?", options: ["html", "php", "css", "js"], answer: 2 },
  { question: "Tag HTML untuk menghubungkan CSS eksternal?", options: ["style", "css", "script", "link"], answer: 3 },

  // ===== PHP =====
  { question: "PHP dijalankan di sisi?", options: ["Client", "Browser", "Server", "User"], answer: 2 },
  { question: "Bahasa PHP digunakan untuk?", options: ["Desain web", "Logika server", "Animasi", "Warna"], answer: 1 },
  { question: "Fungsi echo pada PHP adalah?", options: ["Input data", "Menampilkan output", "Perulangan", "Percabangan"], answer: 1 },
  { question: "Simbol untuk variabel pada PHP adalah?", options: ["#", "$", "@", "&"], answer: 1 },
  { question: "Contoh penulisan variabel PHP yang benar?", options: ["angka", "$angka", "var angka", "@angka"], answer: 1 },
  { question: "Operator penjumlahan pada PHP adalah?", options: ["-", "*", "+", "/"], answer: 2 },
  { question: "Percabangan pada PHP menggunakan?", options: ["for", "while", "if", "echo"], answer: 2 },
  { question: "Perulangan pada PHP menggunakan?", options: ["if", "echo", "for", "include"], answer: 2 },
  { question: "Setiap perintah PHP diakhiri dengan?", options: ["titik", "koma", "titik koma", "titik dua"], answer: 2 },
  { question: "Fungsi include pada PHP adalah?", options: ["Menampilkan gambar", "Memanggil file lain", "Menghapus file", "Mengulang data"], answer: 1 },

  // ===== CAMPURAN =====
  { question: "HTML, CSS, dan PHP digunakan untuk membuat?", options: ["Game offline", "Website dinamis", "Aplikasi desktop", "Aplikasi mobile"], answer: 1 },
  { question: "File utama yang pertama kali dibaca browser adalah?", options: ["home.html", "main.html", "index.html", "web.html"], answer: 2 },
  { question: "CSS dapat ditulis di mana?", options: ["HTML saja", "CSS saja", "HTML dan CSS", "Semua benar"], answer: 3 },
  { question: "PHP dapat berjalan tanpa server?", options: ["Bisa", "Tidak bisa", "Kadang bisa", "Tergantung browser"], answer: 1 },
  { question: "XAMPP digunakan sebagai?", options: ["Browser", "Server lokal", "Editor kode", "Database saja"], answer: 1 },
  { question: "Contoh browser untuk membuka web adalah?", options: ["MySQL", "Apache", "Chrome", "PHP"], answer: 2 },
  { question: "HTML termasuk jenis bahasa?", options: ["Pemrograman", "Markup", "Database", "Server"], answer: 1 },
  { question: "CSS bersifat?", options: ["Statik", "Dinamis", "Logika", "Server"], answer: 0 },
  { question: "PHP sering digunakan untuk mengatur?", options: ["Warna", "Animasi", "Logika web", "Font"], answer: 2 },
  { question: "Perintah PHP untuk menampilkan teks adalah?", options: ["echo", "show", "print css", "display"], answer: 0 }
];

// ===== GAME LOGIC =====
let current = 0;
let lives = 5;
let time = 60;
let timer;

function loadQuestion() {
  if (current >= questions.length) {
    alert("🎉 Selamat! Semua soal selesai.");
    location.reload();
    return;
  }

  document.getElementById("question").innerText = questions[current].question;

  const options = document.querySelectorAll(".option");
  options.forEach((btn, i) => {
    btn.innerText = questions[current].options[i];
    btn.disabled = false;
  });

  time = 60;
  document.getElementById("time").innerText = time;
  clearInterval(timer);
  timer = setInterval(countdown, 1000);
}

function countdown() {
  time--;
  document.getElementById("time").innerText = time;
  if (time <= 0) loseLife();
}

function checkAnswer(i) {
  clearInterval(timer);
  if (i === questions[current].answer) {
    current++;
  } else {
    loseLife();
  }
  loadQuestion();
}

function loseLife() {
  lives--;
  document.getElementById("lives").innerText = lives;
  current++;
  if (lives <= 0) {
    alert("💀 Game Over!");
    location.reload();
  }
}

loadQuestion();
