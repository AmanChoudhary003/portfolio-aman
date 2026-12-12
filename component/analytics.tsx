<<<<<<< HEAD
import Script from "next/script";

export default function Analytics() {
  if (process.env.NODE_ENV !== "production") return null;

  const gaID = process.env.G_ID;
  if (!gaID) return null;
=======
"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function Analytics() {
  const [canTrack, setCanTrack] = useState(false);
  const gaID = process.env.NEXT_PUBLIC_G_ID;

  useEffect(() => {
    const checkConsent = () => {
      const cookie = Cookies.get("portfolio_consent");
      if (!cookie) {
        setCanTrack(false);
        return;
      }
      try {
        const parsed = JSON.parse(cookie);
        const granted = parsed.status === "granted";
        setCanTrack(granted);

        // If gtag is already loaded and user revokes consent later
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("consent", "update", {
            analytics_storage: granted ? "granted" : "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          });
        }
      } catch {
        setCanTrack(false);
      }
    };

    checkConsent();
    window.addEventListener("cookie-update", checkConsent);
    return () => window.removeEventListener("cookie-update", checkConsent);
  }, []);

  if (process.env.NODE_ENV !== "production" || !gaID || !canTrack) {
    return null;
  }
>>>>>>> 8524219 (project thumbnail updates)

  return (
    <>
      <Script
<<<<<<< HEAD
        id="google-consent-mode"
        strategy="beforeInteractive"
        data-cookieconsent="ignore"
      >
        {` window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments)
    }
    gtag('consent', 'default', {
        'ad_personalization': 'denied',
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'analytics_storage': 'denied',
        'functionality_storage': 'denied',
        'personalization_storage': 'denied',
        'security_storage': 'granted',
        'wait_for_update': 500,
    });
    gtag("set", "ads_data_redaction", true);
    gtag("set", "url_passthrough", false) `}
      </Script>

      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaID}`}
        strategy="afterInteractive"
      ></Script>

      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; 
        function gtag() {window.dataLayer.push(arguments)}
        gtag('js', new Date()); gtag('config', '${gaID}', {
        send_page_view:false})`}
=======
        src={`https://www.googletagmanager.com/gtag/js?id=${gaID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('consent', 'default', {
            'ad_personalization': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'analytics_storage': 'granted',
            'functionality_storage': 'granted',
            'personalization_storage': 'denied',
            'security_storage': 'granted'
          });
          gtag('js', new Date());
          gtag('config', '${gaID}');
        `}
>>>>>>> 8524219 (project thumbnail updates)
      </Script>
    </>
  );
}
