import { Type, type Static } from "@sinclair/typebox";

export const AskRequest = Type.Object({
  message: Type.String({
    minLength: 1,
    maxLength: 1000,
    description: "Pesan pengguna untuk chatbot Polinema.",
  }),
});
export type AskRequest = Static<typeof AskRequest>;

export const TopicCard = Type.Object({
  id: Type.String({ description: "Kode topik." }),
  title: Type.String({ description: "Judul kartu." }),
  body: Type.String({ description: "Isi kartu berupa teks pendek." }),
  links: Type.Array(
    Type.Object({
      label: Type.String(),
      url: Type.String({ format: "uri" }),
    }),
    { description: "Tautan terkait dari situs resmi." },
  ),
  followUp: Type.Array(Type.String(), {
    description: "Dua pertanyaan lanjutan.",
  }),
});
export type TopicCard = Static<typeof TopicCard>;

export const AskResponse = Type.Object({
  reply: Type.String({
    description: "Ringkasan atau pesan untuk pengguna.",
  }),
  cards: Type.Array(TopicCard, {
    description: "Kartu topik yang dipilih. Kosong jika tidak ada topik yang lolos.",
  }),
  topics: Type.Array(Type.String(), {
    description: "Label topik yang terdeteksi.",
  }),
  rejected: Type.Boolean({
    description: "True jika pesan dianggap penyisipan atau luar topik.",
  }),
  menu: Type.Optional(Type.Array(Type.String(), {
    description: "Daftar menu topik yang tersedia. Hanya muncul jika tidak ada topik yang lolos.",
  })),
});
export type AskResponse = Static<typeof AskResponse>;

export const ErrorResponse = Type.Object({
  error: Type.String(),
  message: Type.String(),
});
export type ErrorResponse = Static<typeof ErrorResponse>;
