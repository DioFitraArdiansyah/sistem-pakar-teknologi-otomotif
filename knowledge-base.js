// Basis pengetahuan. Kode G = gejala, F = fakta antara, K = kesimpulan.
// Setiap aturan: JIKA semua "jika" terpenuhi MAKA "maka" menjadi fakta baru.
const BASIS = {
  komputer: {
    nama: "Komputer / Laptop",
    gejala: {
      G01: "Tidak menyala sama sekali", G02: "Lampu indikator daya mati",
      G03: "Menyala tetapi layar tetap hitam", G04: "Terdengar bunyi beep berulang",
      G05: "Sering mati sendiri", G06: "Badan perangkat terasa sangat panas",
      G07: "Kipas sangat bising atau tidak berputar", G08: "Sangat lambat saat membuka aplikasi",
      G09: "Terdengar bunyi klik dari penyimpanan", G10: "Sering muncul blue screen",
      G11: "Muncul iklan atau program tak dikenal"
    },
    aturan: [
      { id: "R01", jika: ["G01","G02"], maka: "F01" },
      { id: "R02", jika: ["F01"], maka: "K01" },
      { id: "R03", jika: ["G03","G04"], maka: "K02" },
      { id: "R04", jika: ["G06","G07"], maka: "F02" },
      { id: "R05", jika: ["F02","G05"], maka: "K03" },
      { id: "R06", jika: ["G08","G09"], maka: "K04" },
      { id: "R07", jika: ["G10","G04"], maka: "K02" },
      { id: "R08", jika: ["G08","G11"], maka: "K05" }
    ],
    fakta: { F01: "Tidak ada pasokan daya", F02: "Terjadi panas berlebih" },
    kesimpulan: {
      K01: ["Gangguan adaptor, baterai, atau power supply", "Coba adaptor atau stopkontak lain, periksa kabel, lalu uji baterai dan power supply."],
      K02: ["Kerusakan atau kendurnya RAM", "Matikan daya, bersihkan kontak RAM, pasang kembali, atau uji satu keping bergantian."],
      K03: ["Overheating pada sistem pendingin", "Bersihkan debu pada kipas dan heatsink, ganti thermal paste."],
      K04: ["Penyimpanan (hard disk) mulai rusak", "Segera cadangkan data, lalu ganti dengan SSD."],
      K05: ["Terinfeksi malware atau adware", "Pindai dengan antivirus terbaru dan hapus program yang tidak dikenal."]
    }
  },
  motor: {
    nama: "Sepeda Motor",
    gejala: {
      G01: "Mesin susah atau tidak mau hidup", G02: "Busi tidak memercikkan api",
      G03: "Klakson lemah dan lampu redup", G04: "Starter elektrik tidak berputar",
      G05: "Keluar asap putih dari knalpot", G06: "Oli mesin cepat berkurang",
      G07: "Tarikan berat atau lemah", G08: "Mesin meraung tetapi laju lambat (matic)",
      G09: "Getaran kasar saat mulai jalan", G10: "Bensin boros", G11: "Filter udara kotor"
    },
    aturan: [
      { id: "R01", jika: ["G01","G02"], maka: "K01" },
      { id: "R02", jika: ["G03","G04"], maka: "K02" },
      { id: "R03", jika: ["G05","G06"], maka: "F01" },
      { id: "R04", jika: ["F01","G07"], maka: "K03" },
      { id: "R05", jika: ["G08","G09"], maka: "K04" },
      { id: "R06", jika: ["G10","G11"], maka: "F02" },
      { id: "R07", jika: ["F02","G07"], maka: "K05" }
    ],
    fakta: { F01: "Oli ikut terbakar di ruang bakar", F02: "Pasokan udara terhambat" },
    kesimpulan: {
      K01: ["Gangguan sistem pengapian", "Periksa busi, kabel busi, koil, dan CDI/ECU."],
      K02: ["Aki lemah atau rusak", "Ukur tegangan aki, isi ulang atau ganti, periksa sistem pengisian."],
      K03: ["Ring piston atau seal klep aus", "Bawa ke bengkel untuk tes kompresi dan turun mesin."],
      K04: ["CVT kotor atau v-belt dan kampas aus", "Servis CVT, periksa v-belt, roller, dan kampas ganda."],
      K05: ["Filter udara tersumbat", "Ganti filter udara dan lakukan servis ringan."]
    }
  },
  mobil: {
    nama: "Mobil",
    gejala: {
      G01: "Starter hanya berbunyi klik", G02: "Lampu dashboard redup",
      G03: "Jarum suhu mesin naik tinggi", G04: "Air radiator cepat berkurang",
      G05: "Kipas radiator tidak berputar", G06: "Rem berdecit",
      G07: "Pedal rem terasa dalam", G08: "Minyak rem berkurang",
      G09: "AC tidak dingin", G10: "Kompresor AC tidak bekerja"
    },
    aturan: [
      { id: "R01", jika: ["G01","G02"], maka: "K01" },
      { id: "R02", jika: ["G03","G04"], maka: "F01" },
      { id: "R03", jika: ["G03","G05"], maka: "K03" },
      { id: "R04", jika: ["F01"], maka: "K02" },
      { id: "R05", jika: ["G07","G08"], maka: "K04" },
      { id: "R06", jika: ["G06"], maka: "K05" },
      { id: "R07", jika: ["G09","G10"], maka: "K06" }
    ],
    fakta: { F01: "Sistem pendingin kehilangan cairan" },
    kesimpulan: {
      K01: ["Aki lemah", "Periksa terminal dan tegangan aki, ganti bila sudah soak."],
      K02: ["Kebocoran sistem pendingin", "Jangan buka tutup radiator saat panas. Periksa selang, radiator, dan water pump."],
      K03: ["Kipas radiator atau sekringnya rusak", "Hentikan mobil, periksa sekring, relay, dan motor kipas."],
      K04: ["Kebocoran sistem rem", "Berbahaya. Jangan dikendarai, segera derek ke bengkel."],
      K05: ["Kampas rem aus atau kotor", "Periksa ketebalan kampas rem dan cakram."],
      K06: ["Gangguan kompresor AC", "Periksa sekring, freon, dan kopling magnet kompresor."]
    }
  }
};
