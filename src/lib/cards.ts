import type { TopicCard } from "../types.ts";

export const TOPIC_LABELS = ["profil", "jurusan", "pendaftaran", "kontak"] as const;
export type TopicLabel = (typeof TOPIC_LABELS)[number];

export const MENU: string[] = [
  "Profil Polinema",
  "Jurusan / Program Studi",
  "Pendaftaran",
  "Kontak",
];

const CARDS: Record<TopicLabel, TopicCard> = {
  profil: {
    id: "profil",
    title: "Profil Politeknik Negeri Malang",
    body:
      "Politeknik Negeri Malang (Polinema) adalah perguruan tinggi vokasi negeri " +
      "di Kota Malang, Jawa Timur. Polinema menyelenggarakan pendidikan diploma " +
      "di bidang teknik, bisnis, dan informatika.",
    links: [
      { label: "Situs resmi Polinema", url: "https://www.polinema.ac.id" },
    ],
    followUp: [
      "Apa saja jurusan yang ada di Polinema?",
      "Di mana lokasi kampus Polinema?",
    ],
  },
  jurusan: {
    id: "jurusan",
    title: "Jurusan / Program Studi",
    body:
      "Polinema memiliki beberapa jurusan dan program studi diploma, antara lain " +
      "Teknik Elektro, Teknik Mesin, Teknik Sipil, Akuntansi, Administrasi Bisnis, " +
      "dan Teknologi Informasi.",
    links: [
      {
        label: "Daftar jurusan resmi",
        url: "https://www.polinema.ac.id/akademik/jurusan",
      },
    ],
    followUp: [
      "Bagaimana cara mendaftar kuliah di Polinema?",
      "Apa akreditasi Polinema?",
    ],
  },
  pendaftaran: {
    id: "pendaftaran",
    title: "Pendaftaran Mahasiswa Baru",
    body:
      "Pendaftaran mahasiswa baru Polinema melalui beberapa jalur masuk seperti " +
      "SNBP, SNBT, dan mandiri. Informasi lengkap jadwal dan syarat tersedia di " +
      "situs resmi.",
    links: [
      {
        label: "Informasi pendaftaran resmi",
        url: "https://www.polinema.ac.id/pendaftaran",
      },
    ],
    followUp: [
      "Jalur masuk Polinema ada apa saja?",
      "Berapa biaya pendaftaran kuliah di Polinema?",
    ],
  },
  kontak: {
    id: "kontak",
    title: "Kontak Politeknik Negeri Malang",
    body:
      "Alamat Polinema: Jl. Soekarno Hatta No. 9, Malang, Jawa Timur. " +
      "Informasi kontak lengkap seperti telepon dan email tersedia di situs resmi.",
    links: [
      {
        label: "Halaman kontak resmi",
        url: "https://www.polinema.ac.id/kontak",
      },
    ],
    followUp: [
      "Di mana lokasi kampus Polinema?",
      "Bagaimana cara mendaftar kuliah di Polinema?",
    ],
  },
};

export function getCard(topic: TopicLabel): TopicCard {
  return CARDS[topic];
}

export function getCards(topics: TopicLabel[]): TopicCard[] {
  return topics.map((t) => CARDS[t]);
}
