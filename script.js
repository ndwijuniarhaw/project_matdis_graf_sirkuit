function ubahSisiKeSet(inputSisi) {
  const daftarSisi = inputSisi
    .split(",")
    .map((sisi) => sisi.trim())
    .filter((sisi) => sisi !== "");

  const setSisi = new Set();
  const sisiTidakValid = [];

  daftarSisi.forEach((sisi) => {
    const bagian = sisi.split("-").map((item) => item.trim().toUpperCase());

    if (bagian.length !== 2 || bagian[0] === "" || bagian[1] === "") {
      sisiTidakValid.push(sisi);
      return;
    }

    const simpul1 = bagian[0];
    const simpul2 = bagian[1];

    setSisi.add(`${simpul1}-${simpul2}`);
    setSisi.add(`${simpul2}-${simpul1}`);
  });

  return {
    setSisi,
    sisiTidakValid,
    jumlahSisi: daftarSisi.length - sisiTidakValid.length,
  };
}

function cekSirkuit() {
  const edgesInput = document.getElementById("edgesInput").value.trim();
  const pathInput = document.getElementById("pathInput").value.trim();
  const hasil = document.getElementById("hasilSirkuit");

  if (edgesInput === "" || pathInput === "") {
    hasil.classList.add("show");
    hasil.innerHTML = `
      <h3>Input belum lengkap</h3>
      <p>Masukkan daftar sisi dan urutan lintasan terlebih dahulu.</p>
      <p>Contoh sisi: A-B, B-C, C-A</p>
      <p>Contoh lintasan: A-B-C-A</p>
    `;
    return;
  }

  const dataSisi = ubahSisiKeSet(edgesInput);
  const setSisi = dataSisi.setSisi;

  const lintasan = pathInput
    .split("-")
    .map((simpul) => simpul.trim().toUpperCase())
    .filter((simpul) => simpul !== "");

  if (lintasan.length < 3) {
    hasil.classList.add("show");
    hasil.innerHTML = `
      <h3>Lintasan terlalu pendek</h3>
      <p>Sirkuit minimal memiliki 3 simpul dalam urutan, misalnya A-B-A atau A-B-C-A.</p>
    `;
    return;
  }

  let output = "<h3>Hasil Pengecekan Graf Sirkuit</h3>";
  output += `<p><b>Daftar lintasan:</b> ${lintasan.join(" → ")}</p>`;
  output += `<p><b>Simpul awal:</b> ${lintasan[0]}</p>`;
  output += `<p><b>Simpul akhir:</b> ${lintasan[lintasan.length - 1]}</p>`;

  let semuaSisiValid = true;
  let detailPemeriksaan = "<ul>";

  for (let i = 0; i < lintasan.length - 1; i++) {
    const dari = lintasan[i];
    const ke = lintasan[i + 1];
    const sisi = `${dari}-${ke}`;

    if (setSisi.has(sisi)) {
      detailPemeriksaan += `<li>${dari} ke ${ke}: ada sisi, valid.</li>`;
    } else {
      detailPemeriksaan += `<li>${dari} ke ${ke}: tidak ada sisi, tidak valid.</li>`;
      semuaSisiValid = false;
    }
  }

  detailPemeriksaan += "</ul>";

  const awalSamaAkhir = lintasan[0] === lintasan[lintasan.length - 1];

  output += "<p><b>Pemeriksaan setiap sisi:</b></p>";
  output += detailPemeriksaan;

  output += "<p><b>Pembuktian manual:</b></p>";

  if (awalSamaAkhir) {
    output += `<p>Simpul awal dan simpul akhir sama, yaitu ${lintasan[0]}.</p>`;
  } else {
    output += `<p>Simpul awal dan simpul akhir berbeda, yaitu ${lintasan[0]} dan ${lintasan[lintasan.length - 1]}.</p>`;
  }

  if (semuaSisiValid) {
    output += "<p>Semua pasangan simpul berurutan memiliki sisi pada graf.</p>";
  } else {
    output +=
      "<p>Ada pasangan simpul berurutan yang tidak memiliki sisi pada graf.</p>";
  }

  if (awalSamaAkhir && semuaSisiValid) {
    output += `<p class="benar"><b>Kesimpulan:</b> Lintasan ${lintasan.join("-")} merupakan sirkuit.</p>`;
  } else {
    output += `<p class="salah"><b>Kesimpulan:</b> Lintasan ${lintasan.join("-")} bukan sirkuit.</p>`;
  }

  if (dataSisi.sisiTidakValid.length > 0) {
    output += `
      <p><b>Catatan:</b> Ada format sisi yang tidak valid:</p>
      <p>${dataSisi.sisiTidakValid.join(", ")}</p>
      <p>Gunakan format sisi seperti A-B.</p>
    `;
  }

  hasil.classList.add("show");
  hasil.innerHTML = output;
}

function isiContoh() {
  document.getElementById("edgesInput").value = "A-B, B-C, C-D, D-A, B-D";
  document.getElementById("pathInput").value = "A-B-C-D-A";
}

function resetKalkulator() {
  document.getElementById("edgesInput").value = "";
  document.getElementById("pathInput").value = "";

  const hasil = document.getElementById("hasilSirkuit");
  hasil.classList.remove("show");
  hasil.innerHTML = "";
}

function toggleContoh(nomor) {
  const konten = document.getElementById("contoh" + nomor);

  if (konten.style.display === "block") {
    konten.style.display = "none";
  } else {
    konten.style.display = "block";
  }
}

function cekKuis() {
  const q1 = document.getElementById("q1").value.trim().toLowerCase();
  const q2 = document.getElementById("q2").value.trim().toLowerCase();
  const q3 = document.getElementById("q3").value.trim().toLowerCase();
  const q4 = document.getElementById("q4").value.trim().toLowerCase();
  const q5 = document.getElementById("q5").value.trim().toLowerCase();

  let skor = 0;
  let pembahasan = "<h3>Pembahasan Kuis</h3>";

  if (q1.includes("sama")) {
    skor++;
    pembahasan +=
      "<p>1. Benar. Sirkuit berawal dan berakhir pada simpul yang sama.</p>";
  } else {
    pembahasan +=
      "<p>1. Salah. Jawaban yang benar adalah simpul yang sama.</p>";
  }

  if (q2 === "ya" || q2.includes("iya")) {
    skor++;
    pembahasan +=
      "<p>2. Benar. A-B-C-A termasuk sirkuit karena kembali ke simpul A.</p>";
  } else {
    pembahasan += "<p>2. Salah. A-B-C-A termasuk sirkuit.</p>";
  }

  if (q3 === "tidak" || q3 === "nggak" || q3 === "ga" || q3 === "gak") {
    skor++;
    pembahasan +=
      "<p>3. Benar. A-B-C-D bukan sirkuit karena tidak kembali ke simpul awal.</p>";
  } else {
    pembahasan += "<p>3. Salah. A-B-C-D bukan sirkuit.</p>";
  }

  if (q4.includes("sama")) {
    skor++;
    pembahasan +=
      "<p>4. Benar. Syarat utama sirkuit adalah simpul awal dan akhir harus sama.</p>";
  } else {
    pembahasan += "<p>4. Salah. Jawaban yang benar adalah sama.</p>";
  }

  if (q5 === "tidak" || q5 === "nggak" || q5 === "ga" || q5 === "gak") {
    skor++;
    pembahasan +=
      "<p>5. Benar. Jika tidak ada sisi B-D, maka lintasan tersebut bukan sirkuit.</p>";
  } else {
    pembahasan += "<p>5. Salah. Jawaban yang benar adalah tidak.</p>";
  }

  const hasil = document.getElementById("hasilKuis");
  hasil.classList.add("show");
  hasil.innerHTML = `<p><b>Skor kamu: ${skor} / 5</b></p>` + pembahasan;
}
