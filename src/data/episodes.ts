export interface EpisodeBeat {
  time: string;
  phase: string;
  speaker: string;
  line: string;
}

export interface ShortEpisode {
  id: string;
  number: string;
  slug: string;
  monsterSlug: string;
  title: string;
  hookText: string;
  duration: string;
  status: "ready" | "coming-soon";
  statusLabel: string;
  posterImage: string;
  revealPreviewImage: string;
  youtubeId?: string;
  summary: string;
  sugarHighlight: string;
  transcript: EpisodeBeat[];
}

export const SHORT_EPISODES: ShortEpisode[] = [
  {
    id: "ep-01",
    number: "EP 01",
    slug: "si-jumbo-berwajah-dua",
    monsterSlug: "es-teh-jumbo",
    title: "Jangan Ketipu! Isi Asli 1 Gelas Es Teh Jumbo",
    hookText: "ASLI 10+ SENDOK?!",
    duration: "0:58",
    status: "ready",
    statusLabel: "Pilot Siap Tonton",
    posterImage: "/images/monsters/ep01-si-jumbo-disguise.svg",
    revealPreviewImage: "/images/monsters/ep01-si-jumbo-reveal.svg",
    summary:
      "Di balik gelas es teh manis jumbo yang dingin, imut, dan menggiurkan, Si Jumbo menyamar sambil menyembunyikan ±10–16 sendok teh gula pasir. Yuk bongkar wajah aslinya bareng Si Permen \"O\"!",
    sugarHighlight: "±40–65 g gula (≈ 10–16 sdt)",
    transcript: [
      {
        time: "0:00–0:04",
        phase: "Act 1 · Umpan Manis",
        speaker: "Si Jumbo (Menyamar)",
        line: "\"Panas banget ya? Sini, sedot aku dong! Dingin, seger, manis, gelasnya jumbo lagi!\"",
      },
      {
        time: "0:04–0:14",
        phase: "Act 2 · Bongkar Topeng",
        speaker: "Permen Monster \"O\" (Pemburu Gula)",
        line: "\"Eits, jangan ketipu senyum imutnya! Yuk kita buka tutup gelasnya bareng-bareng… KRAK!\"",
      },
      {
        time: "0:14–0:24",
        phase: "Act 2 · Wajah Asli",
        speaker: "Si Jumbo (Wajah Monster)",
        line: "\"Hihihi, ketahuan deh! Aku cuma pakai kostum es teh biar gunung gulaku nggak curigaan!\"",
      },
      {
        time: "0:24–0:38",
        phase: "Act 2 · Hujan Sendok Teh",
        speaker: "Narator Monster",
        line: "\"Satu gelas jumbo (±500–700 ml) bisa berisi sekitar 40 sampai 65 gram gula pasir — setara 10 sampai 16 sendok teh!\"",
      },
      {
        time: "0:38–0:49",
        phase: "Act 2 · Bandingkan Batas",
        speaker: "Narator Monster",
        line: "\"Padahal, acuan WHO untuk anak usia 2–6 tahun cuma sekitar 4–6 sendok teh sehari. Sekali minum Si Jumbo, langsung bablas 2 kali lipat lebih!\"",
      },
      {
        time: "0:49–0:55",
        phase: "Act 3 · Tukar Pintar",
        speaker: "Permen Monster \"O\"",
        line: "\"Tetap boleh minum segar pas panas — tinggal bilang: 'Teh tawar atau less sugar, ya!' Dah, Monster!\"",
      },
      {
        time: "0:55–0:58",
        phase: "Teaser Episode 02",
        speaker: "Bayangan Si Boba",
        line: "\"Bloop… pop! Siapa nih yang matanya kedip-kedip di dalam mutiara boba? Sugar Is Monster — Bongkar gulanya, lindungi cerianya!\"",
      },
    ],
  },
  {
    id: "ep-02",
    number: "EP 02",
    slug: "rahasia-mutiara-si-boba",
    monsterSlug: "boba-milk-tea",
    title: "Mutiara Berkedip! Rahasia Gula Berlapis Si Boba",
    hookText: "GULA BERLAPIS?!",
    duration: "0:55",
    status: "coming-soon",
    statusLabel: "Segera di YouTube",
    posterImage: "/images/monsters/ep02-si-boba-disguise.svg",
    revealPreviewImage: "/images/monsters/ep02-si-boba-reveal.svg",
    summary:
      "Kenapa Boba Milk Tea bisa manis berlapis-lapis? Intip bagaimana sirup brown sugar, krimer, dan mutiara kenyal bekerja sama menyembunyikan ±9–15 sendok teh gula.",
    sugarHighlight: "±35–60 g gula (≈ 9–15 sdt)",
    transcript: [
      {
        time: "Teaser",
        phase: "Segera Rilis",
        speaker: "Si Boba",
        line: "\"Jangan lupa subscribe @sugarismonster di YouTube biar nggak ketinggalan aksi bongkar Si Boba!\"",
      },
    ],
  },
  {
    id: "ep-03",
    number: "EP 03",
    slug: "tipuan-si-aren-alami",
    monsterSlug: "kopi-susu-gula-aren",
    title: "Katanya Gula Aren Alami? Cek Dulu Wajah Si Aren!",
    hookText: "ALAMI = BEBAS?!",
    duration: "0:55",
    status: "coming-soon",
    statusLabel: "Dalam Produksi",
    posterImage: "/images/monsters/ep03-si-aren-disguise.svg",
    revealPreviewImage: "/images/monsters/ep03-si-aren-reveal.svg",
    summary:
      "Gula aren memang harum dan enak, tapi apakah bebas batas harian? Si Aren membongkar mitos gula aren vs gula pasir untuk Ayah & Bunda.",
    sugarHighlight: "±25–45 g gula (≈ 6–11 sdt)",
    transcript: [
      {
        time: "Teaser",
        phase: "Dalam Produksi",
        speaker: "Si Aren",
        line: "\"Episode 03 sedang disiapkan bareng tinjauan Ahli Gizi. Subscribe @sugarismonster untuk notifikasi tayang!\"",
      },
    ],
  },
  {
    id: "ep-04",
    number: "EP 04",
    slug: "gunung-topping-si-krim",
    monsterSlug: "es-krim-minuman-kekinian",
    title: "Dingin Menipu! Berapa Sendok di Cup Es Krim Kekinian?",
    hookText: "TOPPING DOBEL?!",
    duration: "0:55",
    status: "coming-soon",
    statusLabel: "Dalam Produksi",
    posterImage: "/images/monsters/ep04-si-krim-disguise.svg",
    revealPreviewImage: "/images/monsters/ep04-si-krim-reveal.svg",
    summary:
      "Suhu beku bikin rasa manis terasa lembut — apalagi ditambah saus sirup dan crumble! Yuk lihat jurus tukar pintar bareng buah beku.",
    sugarHighlight: "±30–55 g gula (≈ 7,5–14 sdt)",
    transcript: [
      {
        time: "Teaser",
        phase: "Dalam Produksi",
        speaker: "Si Krim",
        line: "\"Episode 04 bakal membongkar trik suhu dingin dan topping manis. Tulis usulan monster lain di komentar YouTube kami!\"",
      },
    ],
  },
];
