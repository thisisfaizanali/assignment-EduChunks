const iframeRegistry = new Map<string, Window>();

export function registerIframe(
  id: string,
  windowRef: Window
) {
  iframeRegistry.set(id, windowRef);
}

export function unregisterIframe(id: string) {
  iframeRegistry.delete(id);
}

export function getIframe(id: string) {
  return iframeRegistry.get(id);
}

export function getAllIframes() {
  return iframeRegistry;
}