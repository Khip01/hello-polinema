/**
 * Broad routing labels for the current expanded knowledge taxonomy.
 * Detailed website topics remain in knowledge metadata and are not all
 * separate choice labels because one choice request returns one winner.
 */
export const TOPIC_LABELS = [
  "profil-institusi",
  "program-studi",
  "calon-mahasiswa",
  "akademik",
  "layanan-kampus",
  "kehidupan-kampus",
  "informasi-institusi",
] as const;
export type TopicLabel = (typeof TOPIC_LABELS)[number];

export const MENU: string[] = [
  "Profil Institusi",
  "Program Studi dan Jurusan",
  "Calon Mahasiswa",
  "Akademik",
  "Layanan Kampus",
  "Kehidupan Kampus",
  "Informasi Institusi",
];

export interface FollowUp {
  topic: TopicLabel;
  text: string;
}

export const FOLLOW_UPS: Record<TopicLabel, FollowUp[]> = {
  "profil-institusi": [
    { topic: "program-studi", text: "Apa saja program studi yang ada di Polinema?" },
    { topic: "akademik", text: "Bagaimana sistem pendidikan di Polinema?" },
  ],
  "program-studi": [
    { topic: "calon-mahasiswa", text: "Bagaimana cara mendaftar ke program studi Polinema?" },
    { topic: "profil-institusi", text: "Di mana lokasi kampus Polinema?" },
  ],
  "calon-mahasiswa": [
    { topic: "calon-mahasiswa", text: "Jalur masuk Polinema apa saja?" },
    { topic: "program-studi", text: "Program studi apa yang bisa dipilih?" },
  ],
  akademik: [
    { topic: "calon-mahasiswa", text: "Di mana melihat informasi penerimaan mahasiswa baru?" },
    { topic: "kehidupan-kampus", text: "Fasilitas apa saja yang tersedia untuk mahasiswa?" },
  ],
  "layanan-kampus": [
    { topic: "profil-institusi", text: "Bagaimana cara menghubungi Polinema?" },
    { topic: "akademik", text: "Di mana mengakses layanan akademik Polinema?" },
  ],
  "kehidupan-kampus": [
    { topic: "program-studi", text: "Jurusan apa saja yang tersedia di Polinema?" },
    { topic: "layanan-kampus", text: "Layanan mahasiswa apa saja yang tersedia?" },
  ],
  "informasi-institusi": [
    { topic: "profil-institusi", text: "Apa visi dan misi Polinema?" },
    { topic: "layanan-kampus", text: "Di mana menemukan dokumen resmi Polinema?" },
  ],
};

export function getFollowUps(topic: TopicLabel): FollowUp[] {
  return FOLLOW_UPS[topic] ?? [];
}
