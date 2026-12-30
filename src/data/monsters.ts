export type SweetnessLevel = "normal" | "less" | "swap";

export interface SweetnessProfile {
  label: string;
  gramsMin: number;
  gramsMax: number;
  teaspoonsMin: number;
  teaspoonsMax: number;
  badge: string;
  verdict: string;
}

export interface SugarMonster {
  id: string;
  number: string;
  slug: string;
  monsterName: string;
  drinkName: string;
  servingSize: string;
  episodeLabel: string;
  status: "pilot" | "teaser" | "upcoming";
  statusLabel: string;
  disguiseImage: string;
  revealImage: string;
  disguiseQuote: string;
  monsterQuote: string;
  disguiseTricks: string[];
  smartSwapOrder: string;
  smartSwapIdea: string;
  accentColor: string;
  sweetness: Record<SweetnessLevel, SweetnessProfile>;
}

export const SUGAR_MONSTERS: SugarMonster[] = [
  {
    id: "si-jumbo",
    number: "#01",
    slug: "es-teh-jumbo",
    monsterName: "Si Jumbo",
    drinkName: "Es Teh Manis Jumbo",
    servingSize: "1 gelas jumbo (±500–700 ml)",
    episodeLabel: "Episode 01 · Pilot",
    status: "pilot",
    statusLabel: "Pilot Tayang",
    disguiseImage: "/images/monsters/ep01-si-jumbo-disguise.png",
    revealImage: "/images/monsters/ep01-si-jumbo-reveal.png",
    disguiseQuote: "\"Seger banget nih pas siang bolong, dingin lagi—cuma goceng!\"",
    monsterQuote: "\"Ketahuan deh! Aku cuma pakai kostum es teh biar gunung gulaku nggak kelihatan!\"",
    disguiseTricks: [
      "Ukuran gelas raksasa (500–700 ml) bikin 2–3 kali takaran sirup gula terasa biasa saja.",
      "Es batu yang sangat dingin menumpulkan rasa manis di lidah, sehingga gula terasa lebih ringan dari aslinya.",
      "Terlihat seperti \"cuma teh biasa\" yang murah dan aman diminum setiap siang.",
    ],
    smartSwapOrder: "\"Bang, es teh tawar dingin pakai perasan jeruk nipis / less sugar, ya!\"",
    smartSwapIdea:
      "Es teh tawar dingin + irisan lemon/jeruk nipis atau daun mint tetap super segar saat cuaca terik, dengan gula mendekati 0 sdt.",
    accentColor: "#DA934B",
    sweetness: {
      normal: {
        label: "Manis Normal",
        gramsMin: 40,
        gramsMax: 65,
        teaspoonsMin: 10,
        teaspoonsMax: 16,
        badge: "Mode Monster!",
        verdict: "Satu gelas jumbo manis normal bisa langsung melewati 2x batas harian anak!",
      },
      less: {
        label: "Less Sugar (~50%)",
        gramsMin: 20,
        gramsMax: 32,
        teaspoonsMin: 5,
        teaspoonsMax: 8,
        badge: "Lebih Terkendali",
        verdict: "Setengah gula jauh lebih ramah—tetap perhatikan jajanan manis lain di hari yang sama.",
      },
      swap: {
        label: "Tawar / Tukar Pintar",
        gramsMin: 0,
        gramsMax: 4,
        teaspoonsMin: 0,
        teaspoonsMax: 1,
        badge: "Monster Kalah!",
        verdict: "Es teh tawar dingin + jeruk nipis bikin haus hilang tanpa tumpukan gula tersembunyi.",
      },
    },
  },
  {
    id: "si-boba",
    number: "#02",
    slug: "boba-milk-tea",
    monsterName: "Si Boba",
    drinkName: "Boba Milk Tea",
    servingSize: "1 gelas reguler–large (±450–600 ml)",
    episodeLabel: "Episode 02 · Teaser",
    status: "teaser",
    statusLabel: "Teaser Ep. 02",
    disguiseImage: "/images/monsters/ep02-si-boba-disguise.svg",
    revealImage: "/images/monsters/ep02-si-boba-reveal.svg",
    disguiseQuote: "\"Lucu kan mutiaraku? Kenyal, wangi brown sugar, bikin mood langsung naik!\"",
    monsterQuote: "\"Hehe! Meski tehnya dikurangi gulanya, sirup brown sugar di mutiaraku masih nyimpen kejutan!\"",
    disguiseTricks: [
      "Gula datang berlapis-lapis: dari sirup minuman, susu kental/krimer manis, PLUS rendaman brown sugar pada mutiara boba.",
      "Tampilan warna pastel creamy membuat minuman terasa ringan seperti susu biasa.",
      "Sensasi mengunyah boba bikin satu gelas besar habis tanpa sadar dalam beberapa menit.",
    ],
    smartSwapOrder: "\"Pesan 25% sugar / less sugar, tanpa sirup dinding gelas, dan porsi kecil ya!\"",
    smartSwapIdea:
      "Pilih ukuran small/regular dengan 25% sugar, kurangi sirup brown sugar dinding gelas, atau bagi satu gelas untuk diminum bersama.",
    accentColor: "#F6B0B0",
    sweetness: {
      normal: {
        label: "Manis Normal + Boba",
        gramsMin: 35,
        gramsMax: 60,
        teaspoonsMin: 9,
        teaspoonsMax: 15,
        badge: "Mode Monster!",
        verdict: "Kombinasi milk tea + sirup brown sugar + boba menyimpan gula berlapis dalam satu gelas.",
      },
      less: {
        label: "Less Sugar (25–50%)",
        gramsMin: 18,
        gramsMax: 30,
        teaspoonsMin: 4.5,
        teaspoonsMax: 7.5,
        badge: "Lebih Terkendali",
        verdict: "Mengurangi level gula minuman memangkas banyak gula—ingat mutiara boba tetap membawa sedikit rasa manis.",
      },
      swap: {
        label: "Susu Teh Tawar / Share",
        gramsMin: 4,
        gramsMax: 10,
        teaspoonsMin: 1,
        teaspoonsMax: 2.5,
        badge: "Monster Kalah!",
        verdict: "Teh susu tanpa sirup tambahan atau berbagi porsi kecil tetap seru tanpa bikin gula harian bablas.",
      },
    },
  },
  {
    id: "si-aren",
    number: "#03",
    slug: "kopi-susu-gula-aren",
    monsterName: "Si Aren",
    drinkName: "Kopi Susu Gula Aren",
    servingSize: "1 gelas kafe (±350–450 ml)",
    episodeLabel: "Episode 03 · Segera",
    status: "upcoming",
    statusLabel: "Segera Hadir",
    disguiseImage: "/images/monsters/ep03-si-aren-disguise.svg",
    revealImage: "/images/monsters/ep03-si-aren-reveal.svg",
    disguiseQuote: "\"Tenang, ini pakai gula aren alami kok—bukan gula putih biasa!\"",
    monsterQuote: "\"Wkwk! Mau gula aren atau gula pasir, kalau dituang banyak tetap aja dihitung gula tambahan!\"",
    disguiseTricks: [
      "Label \"gula aren\" sering disalahpahami sebagai bebas batas harian, padahal tetap dihitung sebagai gula bebas/tambahan.",
      "Rasa pahit kopi menutupi pekatnya rasa manis sehingga 2–3 pump sirup aren terasa pas di lidah.",
      "Sering diminum tiap hari oleh orang tua (dan kadang dicicip anak) sebagai kebiasaan rutin sore hari.",
    ],
    smartSwapOrder: "\"Es kopi susu less sugar (1/3 sirup aren) atau americano/latte tawar, ya!\"",
    smartSwapIdea:
      "Untuk orang tua: pesan latte tawar atau kurangi sirup aren jadi seperempat. Untuk anak-anak: ganti dengan susu putih segar tanpa kafein dan tanpa sirup.",
    accentColor: "#DA934B",
    sweetness: {
      normal: {
        label: "Manis Normal",
        gramsMin: 25,
        gramsMax: 45,
        teaspoonsMin: 6,
        teaspoonsMax: 11,
        badge: "Mode Monster!",
        verdict: "Satu gelas kopi susu manis normal bisa mengambil hampir seluruh jatah ideal WHO harian orang dewasa.",
      },
      less: {
        label: "Less Sugar (~50%)",
        gramsMin: 12,
        gramsMax: 22,
        teaspoonsMin: 3,
        teaspoonsMax: 5.5,
        badge: "Lebih Terkendali",
        verdict: "Rasa kopi justru lebih keluar dan asupan gula tambahan terpangkas separuh.",
      },
      swap: {
        label: "Latte Tawar / Susu Segar",
        gramsMin: 0,
        gramsMax: 4,
        teaspoonsMin: 0,
        teaspoonsMax: 1,
        badge: "Monster Kalah!",
        verdict: "Nikmati aroma kopi + creamy susu tanpa sirup gula tambahan (untuk anak: susu putih segar dingin!).",
      },
    },
  },
  {
    id: "si-krim",
    number: "#04",
    slug: "es-krim-minuman-kekinian",
    monsterName: "Si Krim",
    drinkName: "Es Krim & Minuman Kekinian",
    servingSize: "1 cup sundae / dessert drink (±300–450 ml)",
    episodeLabel: "Episode 04 · Segera",
    status: "upcoming",
    statusLabel: "Segera Hadir",
    disguiseImage: "/images/monsters/ep04-si-krim-disguise.svg",
    revealImage: "/images/monsters/ep04-si-krim-reveal.svg",
    disguiseQuote: "\"Cuma camilan dingin lembut bertabur topping warna-warni—imut banget kan?\"",
    monsterQuote: "\"Di balik es krim lembut ini ada saus sirup, meses, dan biskuit manis yang numpuk bareng!\"",
    disguiseTricks: [
      "Suhu beku es krim menyamarkan manis yang sangat pekat dibanding saat cair.",
      "Topping saus stroberi/cokelat, crumble biskuit, dan jeli manis diam-diam menggandakan total gula.",
      "Tampilannya yang dingin, warna-warni, dan manis membuatnya sering jadi camilan impulsif sehari-hari.",
    ],
    smartSwapOrder: "\"Pilih porsi mini tanpa saus sirup tambahan, atau bikin es buah potong + yoghurt tawar!\"",
    smartSwapIdea:
      "Jadikan traktiran sesekali dalam porsi kecil tanpa topping sirup ganda—atau buat es stik buah utuh beku bersama anak di rumah.",
    accentColor: "#E75B62",
    sweetness: {
      normal: {
        label: "Cup + Topping Penuh",
        gramsMin: 30,
        gramsMax: 55,
        teaspoonsMin: 7.5,
        teaspoonsMax: 14,
        badge: "Mode Monster!",
        verdict: "Es krim lembut plus saus sirup & topping manis dapat melampaui 2x jatah gula anak usia 2–6 tahun.",
      },
      less: {
        label: "Porsi Kecil Tanpa Saus",
        gramsMin: 14,
        gramsMax: 24,
        teaspoonsMin: 3.5,
        teaspoonsMax: 6,
        badge: "Lebih Terkendali",
        verdict: "Memilih porsi kecil tanpa sirup ekstra langsung menghemat banyak sendok teh gula.",
      },
      swap: {
        label: "Buah Beku / Yoghurt Tawar",
        gramsMin: 0,
        gramsMax: 6,
        teaspoonsMin: 0,
        teaspoonsMax: 1.5,
        badge: "Monster Kalah!",
        verdict: "Potongan mangga/pisang beku atau yoghurt tawar + buah segar tetap dingin, manis alami, dan kaya serat!",
      },
    },
  },
  {
    id: "si-botol-teh",
    number: "#05",
    slug: "teh-kemasan-botol",
    monsterName: "Si Botol Teh",
    drinkName: "Teh Kemasan Botol / Kotak",
    servingSize: "1 botol / kotak (±300–450 ml)",
    episodeLabel: "Episode 05 · Arc 1",
    status: "upcoming",
    statusLabel: "Arc 1 · Segera",
    disguiseImage: "/images/monsters/ep05-si-botol-teh-disguise.svg",
    revealImage: "/images/monsters/ep05-si-botol-teh-reveal.svg",
    disguiseQuote: "\"Praktis banget tinggal ambil di kulkas minimarket—kan cuma teh dingin biasa!\"",
    monsterQuote: "\"Hihi! Kelihatannya lebih ringan dari soda, padahal satu botolku bisa langsung menghabiskan jatah gula harian anak!\"",
    disguiseTricks: [
      "Tampilan daun teh hijau dan botol bening memberi kesan ringan dan alami dibandingkan minuman bersoda.",
      "Banyak kemasan 450–500 ml menulis angka gula per 200 ml (2 sajian per kemasan)—kalau tidak dikalikan 2, gulanya terlihat separuh lebih kecil!",
      "Menurut acuan BPOM Nutri-Level 2026, banyak teh kemasan manis masuk kategori Level C atau D.",
    ],
    smartSwapOrder: "\"Pilih teh kemasan tawar (Nutri-Level A) atau air mineral dingin!\"",
    smartSwapIdea:
      "Cek huruf Nutri-Level di depan botol dan angka 'Gula' ÷ 4 di belakang kemasan. Bawa tumbler air dingin dari rumah saat bepergian agar lebih hemat & segar.",
    accentColor: "#C97D33",
    sweetness: {
      normal: {
        label: "Teh Kemasan Manis",
        gramsMin: 15,
        gramsMax: 30,
        teaspoonsMin: 4,
        teaspoonsMax: 7.5,
        badge: "Mode Monster!",
        verdict: "Satu botol teh manis kemasan bisa langsung memenuhi hingga melebihi jatah harian anak usia 2–6 tahun.",
      },
      less: {
        label: "Varian Less Sugar",
        gramsMin: 8,
        gramsMax: 14,
        teaspoonsMin: 2,
        teaspoonsMax: 3.5,
        badge: "Lebih Terkendali",
        verdict: "Varian less sugar memangkas hampir setengah gula—tetap cek apakah ada lebih dari 1 sajian per botol.",
      },
      swap: {
        label: "Teh Tawar / Air Mineral",
        gramsMin: 0,
        gramsMax: 0,
        teaspoonsMin: 0,
        teaspoonsMax: 0,
        badge: "Monster Kalah!",
        verdict: "Teh tawar kemasan (Nutri-Level A) atau air dingin menyegarkan tenggorokan dengan 0 g gula tambahan.",
      },
    },
  },
  {
    id: "si-sachet",
    number: "#06",
    slug: "minuman-sachet-instan",
    monsterName: "Si Sachet",
    drinkName: "Minuman Serbuk Sachet Instan",
    servingSize: "1 sachet seduh (±20–30 g bubuk)",
    episodeLabel: "Episode 06 · Arc 1",
    status: "upcoming",
    statusLabel: "Arc 1 · Segera",
    disguiseImage: "/images/monsters/ep06-si-sachet-disguise.svg",
    revealImage: "/images/monsters/ep06-si-sachet-reveal.svg",
    disguiseQuote: "\"Harganya super ramah kantong jajan, warnanya cerah, rasa buahnya wangi banget!\"",
    monsterQuote: "\"Buka komposisiku deh—gula pasir hampir selalu duduk di urutan PERTAMA sebelum perisa buahnya!\"",
    disguiseTricks: [
      "Pada banyak minuman serbuk instan, gula pasir adalah bahan pertama dengan porsi paling besar dalam satu sachet.",
      "Gambar buah segar yang mencolok di kemasan sering membuat anak mengira sedang minum sari buah asli.",
      "Rasa super manis dan tajam membiasakan lidah anak sehingga air putih terasa 'hambar' (hipnosis lidah).",
    ],
    smartSwapOrder: "\"Ganti dengan air dingin + irisan jeruk/timun segar di botol minum sendiri!\"",
    smartSwapIdea:
      "Siapkan infused water dingin dengan potongan jeruk, stroberi, atau timun di kulkas—harganya sama ramahnya, tanpa pewarna dan tanpa tumpukan gula serbuk.",
    accentColor: "#EF7B52",
    sweetness: {
      normal: {
        label: "1 Sachet Penuh",
        gramsMin: 15,
        gramsMax: 25,
        teaspoonsMin: 4,
        teaspoonsMax: 6.5,
        badge: "Mode Monster!",
        verdict: "Satu sachet kecil saja sudah mendekati atau menembus batas gula harian anak usia 2–6 tahun!",
      },
      less: {
        label: "Setengah Sachet + Banyak Air",
        gramsMin: 8,
        gramsMax: 13,
        teaspoonsMin: 2,
        teaspoonsMax: 3.5,
        badge: "Lebih Terkendali",
        verdict: "Mengencerkan atau memakai setengah sachet membantu menurunkan intensitas manis secara bertahap.",
      },
      swap: {
        label: "Infused Water Buah Segar",
        gramsMin: 0,
        gramsMax: 2,
        teaspoonsMin: 0,
        teaspoonsMax: 0.5,
        badge: "Monster Kalah!",
        verdict: "Air dingin dengan potongan buah asli memberi aroma segar alami sekaligus melatih lidah mencintai air putih.",
      },
    },
  },
  {
    id: "si-uht-rasa",
    number: "#07",
    slug: "susu-uht-rasa",
    monsterName: "Si UHT Rasa",
    drinkName: "Susu UHT Rasa Cokelat / Stroberi",
    servingSize: "1 kotak sedang (±200 ml)",
    episodeLabel: "Episode 07 · Arc 1",
    status: "upcoming",
    statusLabel: "Arc 1 · Segera",
    disguiseImage: "/images/monsters/ep07-si-uht-rasa-disguise.svg",
    revealImage: "/images/monsters/ep07-si-uht-rasa-reveal.svg",
    disguiseQuote: "\"Aku kan susu berkalsium dengan gambar lucu—boleh minum 3 kotak sehari dong?\"",
    monsterQuote: "\"Susunya memang ada laktosa alami, tapi versi rasa cokelat & stroberi ikut menyelipkan 2–3 sendok teh gula tambahan di tiap kotak!\"",
    disguiseTricks: [
      "Label gizi mencantumkan total gula (gabungan laktosa alami susu ~7–9 g + gula tambahan ~8–11 g), sehingga banyak orang tua tidak sadar ada gula tambahannya.",
      "Karena dianggap 'minuman sehat', anak sering diberi 2–3 kotak susu rasa dalam sehari—gula tambahannya diam-diam menumpuk jadi 6–9 sdt!",
      "Kotak warna cerah dan rasa manis membuat anak enggan minum susu plain/full cream tawar.",
    ],
    smartSwapOrder: "\"Pilih Susu UHT Plain / Full Cream (0 g gula tambahan) untuk stok harian!\"",
    smartSwapIdea:
      "Bandingkan baris komposisi di kotak: Susu UHT Plain hanya berisi susu segar (laktosa alami, 0 g gula tambahan). Kalau anak ingin rasa cokelat, campurkan sedikit bubuk kakao murni tanpa gula atau potongan pisang!",
    accentColor: "#8B573C",
    sweetness: {
      normal: {
        label: "Susu UHT Rasa (Gula Tambahan)",
        gramsMin: 8,
        gramsMax: 11,
        teaspoonsMin: 2,
        teaspoonsMax: 3,
        badge: "Waspada Borongan!",
        verdict: "1 kotak menyumbang ±2–3 sdt gula tambahan (di luar laktosa alami susu). Jika minum 2–3 kotak sehari, batas harian anak langsung jebol!",
      },
      less: {
        label: "1 Kotak Mini (±115–125 ml)",
        gramsMin: 5,
        gramsMax: 7,
        teaspoonsMin: 1,
        teaspoonsMax: 1.5,
        badge: "Lebih Terkendali",
        verdict: "Membatasi maksimal 1 kotak kecil sebagai variasi sesekali menjaga gula tambahan tetap terkontrol.",
      },
      swap: {
        label: "Susu UHT Plain / Full Cream",
        gramsMin: 0,
        gramsMax: 0,
        teaspoonsMin: 0,
        teaspoonsMax: 0,
        badge: "Monster Kalah!",
        verdict: "Susu UHT Plain memberi kalsium & protein utuh dengan 0 g gula tambahan (hanya laktosa alami susu).",
      },
    },
  },
  {
    id: "si-kaleng-kental",
    number: "#08",
    slug: "susu-kental-manis",
    monsterName: "Si Kaleng Kental",
    drinkName: "Susu Kental Manis (SKM)",
    servingSize: "1 takaran saji (±37–42 g / 4 sdm)",
    episodeLabel: "Episode 08 · Arc 1",
    status: "upcoming",
    statusLabel: "Arc 1 · Segera",
    disguiseImage: "/images/monsters/ep08-si-kaleng-kental-disguise.svg",
    revealImage: "/images/monsters/ep08-si-kaleng-kental-reveal.svg",
    disguiseQuote: "\"Namaku ada kata 'susu', warnaku putih creamy—enak banget diseduh tiap pagi!\"",
    monsterQuote: "\"Eits! Lebih dari SEPARUH beratku adalah gula pasir! BPOM saja sudah mengingatkan aku bukan pengganti susu!\"",
    disguiseTricks: [
      "Kata 'susu' membuat banyak keluarga menyeduh SKM sebagai minuman susu harian untuk balita dan anak sekolah.",
      "Lebih dari 50% komposisi SKM adalah gula (±19–22 g per 4 sdm)—satu gelas seduhan pagi langsung menghabiskan hampir seluruh jatah harian anak 2–6 tahun!",
      "Selain diseduh, SKM sering dituang berlimpah sebagai topping martabak, es buah, roti bakar, dan jus.",
    ],
    smartSwapOrder: "\"Gunakan SKM hanya sebagai olesan/topping tipis sesekali—jangan diseduh jadi pengganti susu anak!\"",
    smartSwapIdea:
      "Untuk kebutuhan susu anak usia >1 tahun, pilih susu UHT plain/pasteurisasi tawar sesuai anjuran gizi & BPOM. Di bawah 2 tahun, hindari gula tambahan sama sekali.",
    accentColor: "#E5B763",
    sweetness: {
      normal: {
        label: "1 Saji Seduh / Tuang Penuh (4 sdm)",
        gramsMin: 19,
        gramsMax: 22,
        teaspoonsMin: 5,
        teaspoonsMax: 5.5,
        badge: "Mode Monster!",
        verdict: "Lebih dari 50% beratnya adalah gula! 1 sajian saja sudah memenuhi hampir 100% jatah harian anak 2–6 tahun.",
      },
      less: {
        label: "Olesan Tipis (1 sdm)",
        gramsMin: 5,
        gramsMax: 6,
        teaspoonsMin: 1,
        teaspoonsMax: 1.5,
        badge: "Topping Sesekali",
        verdict: "Dipakai tipis sebagai pelengkap roti atau kue sesekali jauh lebih aman daripada diseduh satu gelas penuh.",
      },
      swap: {
        label: "Susu UHT Plain / Segar",
        gramsMin: 0,
        gramsMax: 0,
        teaspoonsMin: 0,
        teaspoonsMax: 0,
        badge: "Monster Kalah!",
        verdict: "Susu plain tawar adalah pilihan susu yang tepat bagi anak tanpa bom gula tambahan.",
      },
    },
  },
];

export function getMonsterBySlug(slug: string): SugarMonster | undefined {
  return SUGAR_MONSTERS.find((monster) => monster.slug === slug);
}
