// <title> for a service page, kept near Google's ~60-character display limit.
// Shared by seed.js and client/scripts/prerender.js.
export const serviceSeoTitle = (name) => {
  const full = `${name} in India | Nexluit Services`;
  return full.length <= 65 && !/\b(India)\b/.test(name) ? full : `${name} | Nexluit Services`;
};
