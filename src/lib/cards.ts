export const TOPIC_LABELS = ["profil", "jurusan", "pendaftaran", "kontak"] as const;
export type TopicLabel = (typeof TOPIC_LABELS)[number];

export const MENU: string[] = [
  "Profil Polinema",
  "Jurusan / Program Studi",
  "Pendaftaran",
  "Kontak",
];
