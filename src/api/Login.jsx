import { api, hotelIds, savePass, saveStayEnd } from "./client";

/**
 * Logs the guest in with their room number (or booking id), name and phone.
 * Returns the old `roomsData` shape the screens read: { roomId, roomType, bookingId, reservationId }.
 */
export const LoginAPI = async (reservationId, guestName, guestNumber) => {
  if (!reservationId) {
    throw new Error("Enter your room number or booking ID");
  }
  const data = await api("/public/grm/login", {
    method: "POST",
    body: { ...hotelIds(), reference: reservationId.trim(), name: guestName.trim(), phone: guestNumber.trim() },
  });
  savePass(data.pass);
  saveStayEnd(data.stay?.endsAt);
  localStorage.removeItem("grmStayEnded");
  return {
    roomId: data.guest.room || data.guest.bookingId,
    roomType: data.guest.roomType,
    bookingId: data.guest.bookingId,
    reservationId: reservationId.trim(),
  };
};
