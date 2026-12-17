// The guest site's backend: gian-new (Eazotel API). Every call goes through here.
//
// After login the guest gets a signed pass for their stay; it is kept in the browser and sent as
// the X-Guest-Pass header. The stay ends at the hotel's check-out time (later if the hotel extends
// it, at once if the hotel checks the guest out): the API then answers GUEST_STAY_ENDED and the
// site goes to the feedback form, keeping the pass so the review can still be sent.
export const API_URL = (process.env.REACT_APP_API_URL || "https://gn.eazotel.com").replace(/\/+$/, "");

const PASS_KEY = "grmPass";
const STAY_END_KEY = "grmStayEndsAt";

export const savePass = (pass) => localStorage.setItem(PASS_KEY, pass);
export const getPass = () => localStorage.getItem(PASS_KEY);

/** when the stay ends (ISO time, from login / me), or null */
export const saveStayEnd = (endsAt) => (endsAt ? localStorage.setItem(STAY_END_KEY, endsAt) : localStorage.removeItem(STAY_END_KEY));
export const getStayEnd = () => localStorage.getItem(STAY_END_KEY);

/** the stay is over: off to the feedback form (the pass stays, it still sends the review) */
export const STAY_ENDED_EVENT = "grm-stay-ended";
const stayEnded = () => {
  localStorage.setItem("grmStayEnded", "true");
  window.dispatchEvent(new Event(STAY_ENDED_EVENT));
};

/** Forgets the guest (after the review, or when it can't be sent any more). Keeps the hotel. */
export const forgetGuest = () => {
  ["grmPass", STAY_END_KEY, "grmStayEnded", "roomsData", "guestName", "guestNumber", "lastClearTime"].forEach((k) => localStorage.removeItem(k));
};

/** the hotel from the QR link (stored by Home from ?id=&hid=) */
export const hotelIds = () => ({ ndid: localStorage.getItem("hotelid"), hid: localStorage.getItem("hid") });

const signOut = () => {
  localStorage.removeItem(PASS_KEY);
  localStorage.removeItem("roomsData");
  const { ndid, hid } = hotelIds();
  if (!window.location.pathname.startsWith("/login")) window.location.assign(`/home/?id=${ndid}&hid=${hid}`);
};

/**
 * Calls the API and returns `data`. Throws an Error with the API's message (already written
 * for guests) when the call fails.
 */
export const api = async (path, { method = "GET", body, guest = false } = {}) => {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (guest) headers["X-Guest-Pass"] = getPass() || "";
  let response;
  try {
    response = await fetch(`${API_URL}/api/v1${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new Error("No connection. Please check your internet and try again.");
  }
  const json = await response.json().catch(() => null);
  if (response.ok && json?.success) return json.data;
  if (guest && json?.error?.code === "GUEST_SIGNED_OUT") signOut();
  if (guest && json?.error?.code === "GUEST_STAY_ENDED") stayEnded();
  const error = new Error(json?.error?.message || "Something went wrong. Please try again.");
  error.code = json?.error?.code;
  throw error;
};

/**
 * Checks the stay with the API: saves a renewed pass (the hotel extended the stay) and the new end.
 * Throws like api() (GUEST_STAY_ENDED already sends the guest to the feedback form).
 */
export const checkStay = async () => {
  const me = await api("/public/grm/me", { guest: true });
  if (me.pass) savePass(me.pass);
  saveStayEnd(me.stay?.endsAt);
  return me;
};
