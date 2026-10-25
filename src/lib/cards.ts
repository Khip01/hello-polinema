export const TOPIC_LABELS = ["profil", "jurusan", "pendaftaran", "kontak"] as const;
export type TopicLabel = (typeof TOPIC_LABELS)[number];

export const MENU: string[] = [
  "Profil Polinema",
  "Jurusan / Program Studi",
  "Pendaftaran",
  "Kontak",
];

export interface FollowUp {
  topic: TopicLabel;
  text: string;
}

export const FOLLOW_UPS: Record<TopicLabel, FollowUp[]> = {
  profil: [
    { topic: "jurusan", text: "Apa saja jurusan yang ada di Polinema?" },
    { topic: "profil", text: "Di mana lokasi kampus Polinema?" },
  ],
  jurusan: [
    { topic: "pendaftaran", text: "Bagaimana cara mendaftar kuliah di Polinema?" },
    { topic: "profil", text: "Apa akreditasi Polinema?" },
  ],
  pendaftaran: [
    { topic: "pendaftaran", text: "Jalur masuk Polinema ada apa saja?" },
    { topic: "pendaftaran", text: "Berapa biaya pendaftaran kuliah di Polinema?" },
  ],
  kontak: [
    { topic: "profil", text: "Di mana lokasi kampus Polinema?" },
    { topic: "pendaftaran", text: "Bagaimana cara mendaftar kuliah di Polinema?" },
  ],
};

export function getFollowUps(topic: TopicLabel): FollowUp[] {
  return FOLLOW_UPS[topic] ?? [];
}
