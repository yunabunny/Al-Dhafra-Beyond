// Branded fallback for any image that fails to load (offline, blocked host, moved file),
// so a missing photo reads as intentional artwork rather than a broken icon.
export const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#273260'/><stop offset='.55' stop-color='#B4583A'/><stop offset='1' stop-color='#E9A54A'/></linearGradient></defs><rect width='800' height='600' fill='url(#s)'/><circle cx='560' cy='300' r='70' fill='#F6D58E' opacity='.85'/><path d='M0 430 C160 360 300 380 420 420 S660 470 800 400 V600 H0Z' fill='#C9773F'/><path d='M0 500 C200 440 380 470 520 500 S720 540 800 500 V600 H0Z' fill='#9C4A2C'/><text x='40' y='560' font-family='DM Sans,Arial' font-size='22' letter-spacing='6' fill='#F8EBD3'>AL DHAFRA</text></svg>`,
  );

export function installImageFallback() {
  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || img.src === FALLBACK_IMAGE) return;
      const failed = img.src;
      // Give component-level fallbacks (e.g. the gallery's cover image) a chance first.
      setTimeout(() => {
        if (img.src === failed) img.src = FALLBACK_IMAGE;
      }, 60);
    },
    true,
  );
}
