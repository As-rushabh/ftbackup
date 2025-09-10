

const FB_PIXEL_IDS = ["912366031079560", "526415253208908"];

export const trackEvent = (event, params = {}) => {
  // Facebook - send to all pixels
  if (typeof window.fbq === "function") {
    FB_PIXEL_IDS.forEach((id) => {
      window.fbq("track", event, params);
      // console.log(`FB Event sent to Pixel ${id}:`, event, params);
    });
  } else {
    console.warn("FB Pixel not initialized");
  }

  // Snapchat
  if (typeof window.snaptr === "function") {
    window.snaptr("track", event, params);
    // console.log("Snap Event:", event, params);
  } else {
    console.warn("Snap Pixel not initialized");
  }

  // Google Tag Manager
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event,
      ...params,
    });
    // console.log("GTM Event:", event, params);
  } else {
    console.warn("⚠️ GTM not initialized");
  }
};
