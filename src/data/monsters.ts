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
    disguiseImage: "/images/monsters/ep01-si-jumbo-disguise.svg",
    revealImage: "/images/monsters/ep01-si-jumbo-reveal.svg",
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
];

export function getMonsterBySlug(slug: string): SugarMonster | undefined {
  return SUGAR_MONSTERS.find((monster) => monster.slug === slug);
}
