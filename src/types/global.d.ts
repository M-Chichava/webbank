export {};

declare global {
  interface Window {
    __IS_EMBEDDED__?: boolean;
  }
}
