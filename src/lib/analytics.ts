declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        eventData?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

export function trackUmamiEvent(
  eventName: string,
  eventData?: Record<string, string | number | boolean | null | undefined>
): void {
  if (typeof window === "undefined" || !window.umami?.track) return;

  if (!eventData) {
    window.umami.track(eventName);
    return;
  }

  const cleanData: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(eventData)) {
    if (value !== null && value !== undefined) {
      cleanData[key] = value;
    }
  }

  window.umami.track(eventName, cleanData);
}
