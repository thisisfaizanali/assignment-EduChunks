export const MESSAGE_TYPES = {
  CONTENT_CHANGE: "CONTENT_CHANGE",
  APPLY_CONTENT: "APPLY_CONTENT",
} as const;

export type MessageType =
  (typeof MESSAGE_TYPES)[keyof typeof MESSAGE_TYPES];

export interface ContentChangeMessage {
  type: typeof MESSAGE_TYPES.CONTENT_CHANGE;

  payload: {
    html: string;
    sourceId: string;
  };
}

export interface ApplyContentMessage {
  type: typeof MESSAGE_TYPES.APPLY_CONTENT;

  payload: {
    html: string;
  };
}

export type EditorMessage =
  | ContentChangeMessage
  | ApplyContentMessage;