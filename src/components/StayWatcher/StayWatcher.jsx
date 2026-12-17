import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { STAY_ENDED_EVENT, checkStay, getPass, getStayEnd } from "../../api/client";

// how often the open site looks at the clock (cheap, no request)
const TICK_MS = 30_000;
// and asks the API about the stay anyway (an early check-out or an extension by the hotel)
const CHECK_EVERY_MS = 10 * 60_000;

const ended = () => localStorage.getItem("grmStayEnded") === "true";

/**
 * Ends the guest's session when their stay ends, like the hotel's own check-out:
 * - at the stay's end time (the hotel's check-out time on the check-out day) the API is asked;
 *   if the hotel extended the stay it answers a new end (and a renewed pass) and nothing happens;
 * - otherwise, or when the hotel checks the guest out early, the API answers GUEST_STAY_ENDED and
 *   the guest is taken to the feedback form.
 * Renders nothing.
 */
const StayWatcher = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const toFeedback = () => {
      if (!["/feedback", "/thanks"].includes(window.location.pathname)) navigate("/feedback", { replace: true });
    };
    if (getPass() && ended()) toFeedback();
    window.addEventListener(STAY_ENDED_EVENT, toFeedback);
    return () => window.removeEventListener(STAY_ENDED_EVENT, toFeedback);
  }, [navigate, pathname]);

  useEffect(() => {
    let lastCheck = 0;
    let busy = false;
    const tick = async (force = false) => {
      if (busy || !getPass() || ended()) return;
      const endsAt = Date.parse(getStayEnd() || "");
      const now = Date.now();
      const due = force || (Number.isFinite(endsAt) && now >= endsAt) || now - lastCheck >= CHECK_EVERY_MS;
      if (!due) return;
      busy = true;
      lastCheck = now;
      try {
        await checkStay();
      } catch {
        // GUEST_STAY_ENDED / signed out are handled in api(); no connection: try again next tick
      } finally {
        busy = false;
      }
    };
    tick(true);
    const timer = setInterval(() => tick(), TICK_MS);
    // a phone that slept through the check-out time checks as soon as the page is seen again
    const onVisible = () => document.visibilityState === "visible" && tick(true);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return null;
};

export default StayWatcher;
