import { Type, type Static } from "@sinclair/typebox";

export const AskRequest = Type.Object({
  message: Type.String({
    minLength: 1,
    maxLength: 1000,
    description: "User message sent to the Hello Polinema chatbot.",
  }),
});
export type AskRequest = Static<typeof AskRequest>;

export const AskResponse = Type.Object({
  reply: Type.String({
    description: "Answer grounded in the knowledge base.",
  }),
  topics: Type.Array(Type.String(), {
    description: "The detected broad routing area.",
  }),
  confidence: Type.Number({
    description: "Routing confidence score from 0 to 1.",
  }),
  rejected: Type.Boolean({
    description: "Whether the message was classified as off-topic.",
  }),
  followUp: Type.Optional(Type.Array(Type.Object({
    topic: Type.String({
      description: "Broad routing area for the follow-up question.",
    }),
    text: Type.String({
      description: "Follow-up question text.",
    }),
  }), {
    description: "Suggested follow-up questions with their routing areas.",
  })),
  menu: Type.Optional(Type.Array(Type.String(), {
    description: "Available routing areas, returned only for off-topic messages.",
  })),
});
export type AskResponse = Static<typeof AskResponse>;

export const ErrorResponse = Type.Object({
  error: Type.String(),
  message: Type.String(),
});
export type ErrorResponse = Static<typeof ErrorResponse>;
