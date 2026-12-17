// The browser tab and the phone's home-screen icon show the hotel: its name, logo and colour.
// index.html holds the defaults until the hotel loads.

const setLink = (rel, href) => {
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
};

const setMeta = (attr, key, content) => {
  let meta = document.querySelector(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
};

/** hotel = { name, logoUrl, brandColor, city } */
export const applyHotelMeta = ({ name, logoUrl, brandColor, city }) => {
  if (!name) return;
  const title = `${name} · Guest services`;
  const description = `Ask ${name}${city ? `, ${city},` : ""} for towels, room cleaning, help with luggage and more, straight from your room.`;
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("name", "apple-mobile-web-app-title", name);
  if (brandColor) setMeta("name", "theme-color", brandColor);
  if (logoUrl) {
    setLink("icon", logoUrl);
    setLink("apple-touch-icon", logoUrl);
    setMeta("property", "og:image", logoUrl);
  }
};
