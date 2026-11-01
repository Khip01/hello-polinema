import { Type, type Static } from "@sinclair/typebox";

export const AskRequest = Type.Object({
  message: Type.String({
    minLength: 1,
    maxLength: 1000,
    description: "Pesan pengguna untuk chatbot Polinema.",
  }),
});
export type AskRequest = Static<typeof AskRequest>;

export const AskResponse = Type.Object({
  reply: Type.String({
    description: "Jawaban berdasarkan knowledge base.",
  }),
  topics: Type.Array(Type.String(), {
    description: "Satu area routing utama yang terdeteksi.",
  }),
  confidence: Type.Number({
    description: "Skor keyakinan routing (0-1).",
  }),
  rejected: Type.Boolean({
    description: "True jika pesan dianggap luar topik.",
  }),
  followUp: Type.Optional(Type.Array(Type.Object({
    topic: Type.String({
      description: "Area routing broad dari pertanyaan lanjutan ini.",
    }),
    text: Type.String({
      description: "Isi pertanyaan lanjutannya.",
    }),
  }), {
    description: "Pertanyaan lanjutan yang disarankan, lengkap dengan area routingnya.",
  })),
  menu: Type.Optional(Type.Array(Type.String(), {
    description: "Daftar area routing. Hanya muncul jika luar topik.",
  })),
});
export type AskResponse = Static<typeof AskResponse>;

export const ErrorResponse = Type.Object({
  error: Type.String(),
  message: Type.String(),
});
export type ErrorResponse = Static<typeof ErrorResponse>;
