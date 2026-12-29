const $ = id => document.getElementById(id);
let aktif = "komputer";

function tampilkan() {
  const data = BASIS[aktif];
  $("kategori").innerHTML = Object.entries(BASIS).map(([k, v]) =>
    `<button data-k="${k}" aria-pressed="${k === aktif}">${v.nama}</button>`).join("");
  $("gejala").innerHTML = Object.entries(data.gejala).map(([k, v]) =>
    `<label><input type="checkbox" value="${k}"><span><span class="kode">${k}</span> ${v}</span></label>`).join("");
  $("aturan").innerHTML = "<ul>" + data.aturan.map(r =>
    `<li><b>${r.id}</b>: JIKA ${r.jika.map(nama).join(" DAN ")} MAKA ${nama(r.maka)}</li>`).join("") + "</ul>";
  kosong();
}

function nama(kode) {
  const d = BASIS[aktif];
  return d.gejala[kode] || d.fakta[kode] || d.kesimpulan[kode][0];
}

function kosong(pesan = "Pilih gejala, lalu tekan Diagnosa.") {
  $("hasil").innerHTML = `<h2>Hasil diagnosa</h2><p>${pesan}</p>`;
}

function diagnosa() {
  const dipilih = [...document.querySelectorAll("#gejala input:checked")].map(i => i.value);
  if (!dipilih.length) return kosong("Belum ada gejala yang dicentang. Pilih minimal satu.");
  const data = BASIS[aktif];
  const { fakta, jejak } = forwardChaining(dipilih, data.aturan);
  const hasil = [...fakta].filter(k => data.kesimpulan[k]);

  let html = "<h2>Hasil diagnosa</h2>";
  html += hasil.map(k => {
    const [judul, solusi] = data.kesimpulan[k];
    return `<div class="diagnosa"><h3>${judul}</h3><p>${solusi}</p></div>`;
  }).join("");

  if (!hasil.length) {
    html += "<p>Belum ada aturan yang terpenuhi. Periksa apakah ada gejala lain yang juga muncul.</p>";
    const dekat = data.aturan.filter(r => r.jika.some(k => dipilih.includes(k)));
    if (dekat.length) html += "<ul>" + dekat.map(r =>
      `<li>${nama(r.maka)}: cek juga "${r.jika.filter(k => !fakta.has(k)).map(nama).join('" dan "')}"</li>`).join("") + "</ul>";
  } else {
    html += '<h3>Alur penalaran</h3><ol class="trace">' + jejak.map(r =>
      `<li><span class="kode">${r.id}</span> (iterasi ${r.iterasi}): ${r.jika.map(nama).join(" + ")}, maka <b>${nama(r.maka)}</b></li>`).join("") + "</ol>";
  }
  $("hasil").innerHTML = html;
}

$("kategori").addEventListener("click", e => {
  if (e.target.dataset.k) { aktif = e.target.dataset.k; tampilkan(); }
});
$("proses").addEventListener("click", diagnosa);
$("reset").addEventListener("click", tampilkan);
tampilkan();
