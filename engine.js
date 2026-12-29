// Forward chaining: mulai dari fakta (gejala), jalankan aturan yang
// seluruh premisnya terpenuhi, ulangi sampai tidak ada fakta baru.
function forwardChaining(gejalaDipilih, aturan) {
  const fakta = new Set(gejalaDipilih);
  const terpakai = new Set();
  const jejak = [];
  let berubah = true;
  let iterasi = 0;
  while (berubah) {
    berubah = false;
    iterasi++;
    for (const r of aturan) {
      if (terpakai.has(r.id) || !r.jika.every(k => fakta.has(k))) continue;
      terpakai.add(r.id);
      jejak.push({ ...r, iterasi });
      fakta.add(r.maka);
      berubah = true;
    }
  }
  return { fakta, jejak };
}
if (typeof module !== "undefined") module.exports = forwardChaining;
