import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { AuditConsent } from "@/app/actions/consentaudit";

export const useConsent = () => {
  const [showBanner, setShowBanner] = useState<boolean>(false);

  useEffect(() => {
    const checkCookie = () => {
      const cookie = Cookies.get("portfolio_consent");
      setShowBanner(!cookie);
    };

    checkCookie();

    const handleForceOpen = () => setShowBanner(true);

    const handleConsentUpdate = () => checkCookie();

    window.addEventListener("cookie-open", handleForceOpen);
    window.addEventListener("cookie-update", handleConsentUpdate);

    return () => {
      window.removeEventListener("cookie-open", handleForceOpen);
      window.removeEventListener("cookie-update", handleConsentUpdate);
    };
  }, []);

  const handleConsent = async (status: "granted" | "denied") => {
    setShowBanner(false);

    const existingCookie = Cookies.get("portfolio_consent");
    let existingId: string | null = null;

    if (existingCookie) {
      try {
        existingId = JSON.parse(existingCookie).consentId;
      } catch (err) {
        console.error("Unable to parse existing consent cookie", err);
      }
    }

    const finalId = existingId || crypto.randomUUID();

    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: status,
        ad_storage: status,
        ad_user_data: status,
        ad_personalization: status,
      });

      window.gtag("event", "page_view", {
        page_location: window.location.href,
        page_path: window.location.pathname,
        page_title: document.title,
      });

      window.gtag("event", "consent_changed", {
        consent_status: status,
        consent_id: finalId,
      });
    }

    const consentValue = JSON.stringify({ consentId: finalId, status });
    Cookies.set("portfolio_consent", consentValue, {
      expires: 365,
      path: "/",
      sameSite: "lax",
      // secure: process.env.NODE_ENV === "production",
    });

    window.dispatchEvent(new Event("cookie-update"));

    try {
      await AuditConsent({
        consentId: finalId,
        status: status,
        userAgent: navigator.userAgent,
      });
    } catch (err) {
      console.error("Unable to send consent audit to server", err);
    }
  };

  return { showBanner, handleConsent };
};
