import { api } from "./client";

/** The guest's own requests at this hotel, newest first: { data: [...] }, or { message } on failure. */
export const MyRequestAPI = async () => {
  try {
    const data = await api("/public/grm/requests", { guest: true });
    return { data, message: data.length ? "" : "Request not found" };
  } catch (error) {
    return { data: [], message: error.message };
  }
};

/** Sends an emergency alert with the guest's location (or their words when there is none). */
export const EmergencyAPI = async ({ latitude, longitude, message }) =>
  api("/public/grm/emergencies", {
    method: "POST",
    guest: true,
    body: latitude !== undefined ? { latitude, longitude } : { message },
  });

/**
 * The hotel's name, photo, logo and phone, in the shapes the screens read:
 *   hotelDetails = { HotelName, BgImage, Footer: { Logo } }
 *   websiteData  = { Footer: { Phone }, Images: [{ Image }] }
 */
export const HotelAPI = async (ndid, hid) => {
  const p = await api(`/public/booking/property?ndid=${encodeURIComponent(ndid)}&hid=${encodeURIComponent(hid)}`);
  const photo = p.photos?.[0]?.url || p.logoUrl || "/logo.png";
  return {
    hotel: { name: p.name, logoUrl: p.logoUrl || "", brandColor: p.brandColor || "", city: p.city || "" },
    hotelDetails: { HotelName: p.name, BgImage: photo, Footer: { Logo: p.logoUrl || "" } },
    websiteData: { Footer: { Phone: p.contact?.phone || "" }, Images: [{ Image: photo }] },
  };
};

/** What this hotel offers its guests: { services: ["wifi", "towels", …], wifi: { name, password } | null } */
export const GuestServicesAPI = () => api("/public/grm/services", { guest: true });

/** The guest's review at the end of the stay: rating 1-5, comment, suggestion for the app. */
export const FeedbackAPI = ({ rating, comment, suggestion }) =>
  api("/public/grm/feedback", { method: "POST", guest: true, body: { rating, comment, suggestion } });
