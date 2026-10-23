export const TOPIC_LABELS = ["profil", "jurusan", "pendaftaran", "kontak"] as const;
export type TopicLabel = (typeof TOPIC_LABELS)[number];

export const MENU: string[] = [
  "Profil Polinema",
  "Jurusan / Program Studi",
  "Pendaftaran",
  "Kontak",
];

export const FOLLOW_UPS: Record<TopicLabel, string[]> = {
  profil: [
    "Apa saja jurusan yang ada di Polinema?",
    "Di mana lokasi kampus Polinema?",
  ],
  jurusan: [
    "Bagaimana cara mendaftar kuliah di Polinema?",
    "Apa akreditasi Polinema?",
  ],
  pendaftaran: [
    "Jalur masuk Polinema ada apa saja?",
    "Berapa biaya pendaftaran kuliah di Polinema?",
  ],
  kontak: [
    "Di mana lokasi kampus Polinema?",
    "Bagaimana cara mendaftar kuliah di Polinema?",
  ],
};

export function getFollowUps(topic: TopicLabel): string[] {
  return FOLLOW_UPS[topic] ?? [];
}
