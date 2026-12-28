export interface AgeGuideline {
  id: "kids-2-6" | "kids-7-10" | "adult-ideal" | "adult-max";
  label: string;
  shortLabel: string;
  ageRange: string;
  gramsLabel: string;
  gramsMax: number;
  teaspoonsLabel: string;
  teaspoonsMid: number;
  teaspoonsMax: number;
  source: string;
  note: string;
}

export const BRAND_META = {
  name: "Sugar Is Monster",
  handle: "@sugarismonster",
  hashtag: "#SugarIsMonster",
  tagline: "Bongkar gulanya, lindungi cerianya.",
  hookLine: "Manis di luar, monster di dalam.",
  swapMantra: "Tetap segar — bilang tawar atau less sugar!",
  youtubeUrl: "https://www.youtube.com/@sugarismonster",
  instagramUrl: "https://www.instagram.com/sugarismonster",
  tiktokUrl: "https://www.tiktok.com/@sugarismonster",
  standardDisclaimer:
    "Catatan: Konten ini dibuat murni untuk edukasi keluarga mengenai gula tersembunyi dan tidak merujuk pada merek, perusahaan, atau institusi tertentu. Takaran gula tiap minuman dapat berbeda-beda; informasi ini mengacu pada panduan gizi umum dan bukan pengganti saran medis atau ahli gizi.",
  conversionNote: "Konversi umum gula pasir: 1 sendok teh (sdt) ≈ 4 gram · 1 sendok makan (sdm) ≈ 12,5 gram.",
} as const;

export const UNDER_TWO_GUIDELINE = {
  label: "Anak di bawah 2 tahun",
  gramsLabel: "0 g gula tambahan",
  teaspoonsLabel: "Tanpa gula tambahan",
  source: "Panduan MPASI Kemenkes RI & WHO",
  note: "Anak usia < 2 tahun tidak dianjurkan diberi gula tambahan dalam minuman atau makanan.",
} as const;

export const AGE_GUIDELINES: AgeGuideline[] = [
  {
    id: "kids-2-6",
    label: "Anak 2–6 Tahun",
    shortLabel: "Anak 2–6 thn",
    ageRange: "2–6 tahun",
    gramsLabel: "±19–25 g / hari",
    gramsMax: 25,
    teaspoonsLabel: "4–6 sdt",
    teaspoonsMid: 5,
    teaspoonsMax: 6,
    source: "Acuan WHO & gizi anak",
    note: "Jatah ideal harian untuk anak usia TK–awal SD agar energi stabil dan gigi tetap sehat.",
  },
  {
    id: "kids-7-10",
    label: "Anak 7–10 Tahun",
    shortLabel: "Anak 7–10 thn",
    ageRange: "7–10 tahun",
    gramsLabel: "±24–30 g / hari",
    gramsMax: 30,
    teaspoonsLabel: "6–7 sdt",
    teaspoonsMid: 6.5,
    teaspoonsMax: 7,
    source: "Acuan WHO & gizi anak",
    note: "Batas harian untuk anak usia SD yang mulai aktif beraktivitas dan sering menemui minuman manis sehari-hari.",
  },
  {
    id: "adult-ideal",
    label: "Dewasa (Ideal WHO)",
    shortLabel: "Dewasa Ideal",
    ageRange: "Dewasa (<5% energi)",
    gramsLabel: "±25 g / hari",
    gramsMax: 25,
    teaspoonsLabel: "~6 sdt",
    teaspoonsMid: 6,
    teaspoonsMax: 6,
    source: "WHO (target ideal <5% energi)",
    note: "Target tambahan WHO untuk manfaat kesehatan ekstra bagi Ayah & Bunda.",
  },
  {
    id: "adult-max",
    label: "Dewasa (Maks. Kemenkes)",
    shortLabel: "Dewasa Maks.",
    ageRange: "Dewasa (G4-G1-L5)",
    gramsLabel: "Maks. 50 g / hari",
    gramsMax: 50,
    teaspoonsLabel: "4 sdm (≈12 sdt)",
    teaspoonsMid: 12,
    teaspoonsMax: 12,
    source: "Kemenkes RI (Permenkes No. 30/2013)",
    note: "Batas maksimal harian dewasa dari seluruh makanan & minuman seharian (G4 = 4 sendok makan gula).",
  },
];

export const CONVERSATION_SCRIPTS = [
  {
    situation: "Saat anak minta Es Teh Jumbo di cuaca panas",
    tip: "Alihkan jadi permainan detektif monster, bukan larangan keras.",
    script:
      "\"Wah, itu Si Jumbo lagi pakai kostum es teh dingin, ya! Kalau yang manis banget gulanya bisa 10 sendok lebih. Mau kita kalahin monsternya pakai es teh tawar + lemon atau less sugar?\"",
  },
  {
    situation: "Saat jajan Boba atau Minuman Kekinian di akhir pekan",
    tip: "Ajak anak memilih sendiri level gulanya agar merasa berdaya.",
    script:
      "\"Boleh kok sesekali jajan bareng! Biar Si Boba nggak sembunyiin gunung gula, kita pilih level 25% sugar atau sharing satu gelas berdua, yuk!\"",
  },
  {
    situation: "Saat anak bertanya: \"Berarti buah manis juga monster?\"",
    tip: "Tegaskan perbedaan gula tambahan vs gula alami dalam buah utuh.",
    script:
      "\"Nggak dong! Mangga, pisang, sama jeruk utuh itu punya serat dan vitamin yang justru jadi tim pelindung tubuh. Yang kita bongkar itu gula tambahan yang ngumpet di minuman manis.\"",
  },
] as const;

export const WHOLE_FRUIT_MYTHS = [
  {
    question: "Apakah buah utuh yang manis juga termasuk Monster Gula?",
    answer:
      "Bukan! Beda sama buah utuh—yang kita bongkar adalah gula tambahan tersembunyi (gula pasir, sirup, kental manis, saus gula aren) di minuman kekinian dan jajanan. Buah utuh punya serat alami yang memperlambat penyerapan gula sekaligus memberi vitamin.",
  },
  {
    question: "Apakah anak sama sekali tidak boleh minum yang manis?",
    answer:
      "Boleh kok, tanpa perlu rasa bersalah! Kuncinya adalah tahu seberapa banyak gula yang tersembunyi di dalam satu gelas, lalu membiasakan pilihan pintar: pesan tawar, less sugar, kurangi topping manis, atau berbagi porsi.",
  },
  {
    question: "Kenapa angka gulanya pakai rentang (misalnya 10–16 sdt)?",
    answer:
      "Karena resep, ukuran gelas, takaran gula, dan sirup tiap minuman dapat berbeda-beda. Rentang ini adalah ilustrasi edukasi umum—tidak merujuk pada merek, perusahaan, atau institusi tertentu.",
  },
  {
    question: "Bagaimana akurasi angka di Sugar Is Monster dijaga?",
    answer:
      "Seluruh batas harian mengacu pada Permenkes RI No. 30/2013 (G4-G1-L5), panduan WHO, serta acuan Nutri-Level BPOM (Peraturan BPOM No. 10/2026), dengan pembiasaan tinjauan angka oleh Ahli Gizi terdaftar sebelum episode utama dirilis.",
  },
] as const;

export interface NutriLevelGrade {
  grade: "A" | "B" | "C" | "D";
  label: string;
  sugarPer100ml: string;
  sweetenerRule: string;
  monsterZone: string;
  badgeClass: string;
}

export const NUTRI_LEVEL_GRADES: NutriLevelGrade[] = [
  {
    grade: "A",
    label: "Hijau Tua · Paling Rendah",
    sugarPer100ml: "≤ 0,5 g / 100 ml",
    sweetenerRule: "Tanpa BTP pemanis (alami maupun buatan)",
    monsterZone: "Zona Aman Monster (air putih, teh tawar murni)",
    badgeClass: "bg-[#2E7D5B] text-canvas-cream",
  },
  {
    grade: "B",
    label: "Hijau Muda · Rendah–Sedang",
    sugarPer100ml: "> 0,5 – 6,0 g / 100 ml",
    sweetenerRule: "Hanya boleh BTP pemanis alami",
    monsterZone: "Zona Waspada Ringan (pilihan less sugar ringan)",
    badgeClass: "bg-mint-glow text-plum-ink",
  },
  {
    grade: "C",
    label: "Kuning · Sedang–Tinggi",
    sugarPer100ml: "> 6,0 – 12,5 g / 100 ml",
    sweetenerRule: "Dapat memakai pemanis alami/buatan",
    monsterZone: "Zona Monster Bersembunyi (cek porsi & sajian!)",
    badgeClass: "bg-caramel-drip text-plum-ink",
  },
  {
    grade: "D",
    label: "Merah · Paling Tinggi",
    sugarPer100ml: "> 12,5 g / 100 ml",
    sweetenerRule: "Dapat memakai pemanis alami/buatan",
    monsterZone: "Zona Monster Penuh (sangat perlu dibatasi)",
    badgeClass: "bg-wrapper-coral text-canvas-cream",
  },
];

export const THREE_SECOND_LABEL_STEPS = [
  {
    step: "01",
    title: "Intip Huruf Nutri-Level",
    detail:
      "Cari kode A, B, C, atau D di bagian depan minuman kemasan. Utamakan A atau B untuk pilihan harian keluarga.",
  },
  {
    step: "02",
    title: "Bagi Angka Gula ÷ 4",
    detail:
      "Lihat baris 'Gula' (gram) pada Informasi Nilai Gizi lalu bagi 4 untuk tahu kira-kira jumlah sendok tehnya (1 sdt ≈ 4 g).",
  },
  {
    step: "03",
    title: "Cek Jumlah Sajian per Kemasan",
    detail:
      "Awas trik lipat ganda! Jika satu botol tertulis 2 sajian per kemasan, kalikan angka gulanya dengan 2.",
  },
] as const;
