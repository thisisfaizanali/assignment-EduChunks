import type { EditorMessage } from "../types/messages";
import { MESSAGE_TYPES } from "../types/messages";
import { getAllIframes } from "./iframeRegistry";

export function routeMessage(
  message: EditorMessage
) {
  switch (message.type) {
case MESSAGE_TYPES.CONTENT_CHANGE:
  broadcastToOtherEditors(
    message.payload.sourceId,
    {
      type: MESSAGE_TYPES.APPLY_CONTENT,
      payload: {
        html: message.payload.html,
      },
    }
  );
  break;

    default:
      break;
  }
}

function broadcastToOtherEditors(
  sourceId: string,
  message: EditorMessage
) {
  const iframes = getAllIframes();

  iframes.forEach((iframeWindow, editorId) => {
    if (editorId === sourceId) {
      return;
    }

    iframeWindow.postMessage(
      message,
      window.location.origin
    );
  });
}