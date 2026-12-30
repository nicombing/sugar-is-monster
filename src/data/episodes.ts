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
    duration: "0:55",
    status: "ready",
    statusLabel: "Pilot Siap Tonton",
    posterImage: "/images/monsters/ep01-si-jumbo-disguise.png",
    revealPreviewImage: "/images/monsters/ep01-si-jumbo-reveal.png",
    summary:
      "Manis di lidah cuma 5 detik, tapi di balik gelas es teh manis jumbo yang dingin dan imut, Si Jumbo menyembunyikan ±10–16 sendok teh gula pasir. Yuk bongkar wajah aslinya bareng Permen Monster \"O\"!",
    sugarHighlight: "±40–65 g gula (≈ 10–16 sdt)",
    transcript: [
      {
        time: "0:00–0:03",
        phase: "Beat 1 · Hook Umpan Manis",
        speaker: "Si Jumbo (Menyamar)",
        line: "\"Panas banget, kan? Sedot aku dong—dingin, seger, manis lagi!\"",
      },
      {
        time: "0:03–0:11",
        phase: "Beat 2 · Jebakan Kostum",
        speaker: "Si Jumbo & Permen Monster \"O\"",
        line: "\"Tenang, aku cuma es teh biasa kok! Ditambah es batu super dingin, manisnya nggak kerasa, hihi~\" — \"Eits! Manis di lidah 5 detik… tapi kok senyumnya mencurigakan?\"",
      },
      {
        time: "0:11–0:20",
        phase: "Beat 3 · Bongkar Topeng",
        speaker: "Permen Monster \"O\" & Si Jumbo",
        line: "\"Buka tutupnya… KRAK!\" — \"Hihihi, ketahuan deh! Aku cuma pakai kostum es teh biar gunung gulaku nggak curigaan!\"",
      },
      {
        time: "0:20–0:32",
        phase: "Beat 4 · Hujan Sendok Teh",
        speaker: "Narator Monster",
        line: "\"Satu gelas jumbo kayak gini bisa berisi sekitar 40 sampai 65 gram gula pasir—setara 10 sampai 16 sendok teh gula!\"",
      },
      {
        time: "0:32–0:43",
        phase: "Beat 5 · Seram di Hasil & Batas Harian",
        speaker: "Narator Monster",
        line: "\"Manis di lidah, tapi hasilnya bisa bikin gigi gampang bolong dan tenaga cepat ambruk! Padahal jatah anak 2–6 tahun cuma 4–6 sendok teh sehari—sekali minum, langsung bablas dua kali lipat lebih!\"",
      },
      {
        time: "0:43–0:51",
        phase: "Beat 6 · Tukar Pintar Tanpa Rasa Bersalah",
        speaker: "Permen Monster \"O\"",
        line: "\"Tetap boleh minum segar pas panas—tinggal bilang kalimat sakti: 'Teh tawar pakai jeruk nipis, atau less sugar, ya!' Dah, Monster!\"",
      },
      {
        time: "0:51–0:55",
        phase: "Beat 7 · Teaser Episode 02",
        speaker: "Permen Monster \"O\" & Bayangan Si Boba",
        line: "\"Eh… siapa tuh yang mutiaranya kedip-kedip?! Sugar Is Monster — Bongkar gulanya, lindungi cerianya!\"",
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
    statusLabel: "Naskah Siap Produksi",
    posterImage: "/images/monsters/ep02-si-boba-disguise.svg",
    revealPreviewImage: "/images/monsters/ep02-si-boba-reveal.svg",
    summary:
      "Kelihatannya pastel lembut kayak susu biasa, tapi di balik 1 gelas Boba Milk Tea ada 3 lapis gula tersembunyi (sirup teh susu, sirup dinding gelas, dan rendaman mutiara boba) setara ±9–15 sendok teh gula!",
    sugarHighlight: "±35–60 g gula (≈ 9–15 sdt)",
    transcript: [
      {
        time: "0:00–0:03",
        phase: "Beat 1 · Hook Mutiara Kenyal",
        speaker: "Si Boba (Menyamar)",
        line: "\"Bloop… pop! Lucu kan mutiaraku? Kenyal, wangi, creamy banget!\"",
      },
      {
        time: "0:03–0:11",
        phase: "Beat 2 · Jebakan Warna Pastel",
        speaker: "Si Boba & Permen Monster \"O\"",
        line: "\"Warnaku pastel kalem kayak susu biasa kok—nggak mungkin gulaku banyak!\" — \"Eits! Kok mutiaramu di bawah kedip-kedip sendiri?!\"",
      },
      {
        time: "0:11–0:20",
        phase: "Beat 3 · Tarik Segel & Bongkar Topeng",
        speaker: "Permen Monster \"O\" & Si Boba",
        line: "\"Tarik segelnya… POP!\" — \"Hehe, ketahuan deh! Aku bukan cuma satu lapis manis—aku punya TIGA lapis gula tersembunyi!\"",
      },
      {
        time: "0:20–0:32",
        phase: "Beat 4 · 3 Lapis Hujan Sendok Teh",
        speaker: "Narator Monster",
        line: "\"Lapis satu dari sirup teh susu, lapis dua sirup dinding gelas, lapis tiga mutiara rendaman gula! Totalnya bisa 35 sampai 60 gram—setara 9 sampai 15 sendok teh gula!\"",
      },
      {
        time: "0:32–0:43",
        phase: "Beat 5 · Seram di Hasil & Batas Harian",
        speaker: "Narator Monster",
        line: "\"Manis kenyal di lidah, tapi sirup lengketnya bikin gigi gampang bolong dan kalorinya menumpuk tanpa bikin kenyang lama! Padahal jatah anak 2–6 tahun cuma 4–6 sendok teh sehari—sekali sedot langsung bablas dua kali lipat!\"",
      },
      {
        time: "0:43–0:51",
        phase: "Beat 6 · Tukar Pintar Tanpa Rasa Bersalah",
        speaker: "Permen Monster \"O\"",
        line: "\"Tetap boleh sesekali kok—tinggal bilang: '25% sugar, tanpa sirup dinding gelas, porsi kecil, atau bagi berdua!' Dah, Monster!\"",
      },
      {
        time: "0:51–0:55",
        phase: "Beat 7 · Teaser Episode 03",
        speaker: "Bayangan Si Aren & Permen Monster \"O\"",
        line: "\"Tenang… aku kan pakai gula aren alami~\" — \"Eh, alami berarti bebas?! Sugar Is Monster — Bongkar gulanya, lindungi cerianya!\"",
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
