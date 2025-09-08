// utils/fbPixel.js
export const fbTrack = (event, params = {}) => {
  if (window.fbq) {
    window.fbq("track", event, params);
  } else {
    console.warn("⚠️ FB Pixel not loaded yet");
  }
};
