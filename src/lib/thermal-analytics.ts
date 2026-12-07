type PixelWindow = Window & { fbq?: (...args: unknown[]) => void };
export function trackThermal(event: string, data: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  (window as PixelWindow).fbq?.("track", event, data);
}
