// Keep the number from the original StickyCTA tel link as the single source.
export const CONSULT_PHONE = "01055071460";
export const CONSULT_PHONE_LABEL = "010-5507-1460";
export const CONSULT_PHONE_HREF = `tel:${CONSULT_PHONE}`;

export function isMobileCallDevice() {
  if (typeof navigator === "undefined") return false;
  // Width alone would also classify a narrow desktop window as a phone.
  return /Android|iPhone|iPad|iPod|Windows Phone|IEMobile/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

export function scrollToPhoneConsult() {
  const target = document.getElementById("phone-consult");
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start"
  });
}
