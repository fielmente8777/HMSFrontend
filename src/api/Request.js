import { api } from "./client";

/**
 * Sends a guest request. The room, name and phone come from the guest's pass; only the
 * items and the note are sent.
 */
export const RequestAPI = async (requestBody) => {
  const items = (requestBody.requestedItems || []).map((i) => ({ item: String(i.item), quantity: Number(i.quantity) || 1 }));
  return api("/public/grm/requests", {
    method: "POST",
    guest: true,
    body: { items, specialRequest: requestBody.specialRequest || "" },
  });
};
