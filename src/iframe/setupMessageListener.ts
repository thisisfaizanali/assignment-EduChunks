import type { EditorMessage } from "../types/messages";
import { routeMessage } from "./messageBroker";

export function setupMessageListener() {
  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin) {
      return;
    }

    const message = event.data as EditorMessage;

    console.log("[HOST RECEIVED]", message);

    routeMessage(message);
  });
}