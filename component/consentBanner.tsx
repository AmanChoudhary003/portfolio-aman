"use client";

import { Cookie } from "lucide-react";
import { useState, useEffect } from "react";
import { useConsent } from "@/hook/useConsent";

export default function ConsentBanner() {
  const { showBanner, handleConsent } = useConsent();
  if (!showBanner) return null;
  return (
    <div
      className={`sm:w-100 h-fit p-5 bg-black/70 backdrop-blur-2xl fixed left-3 bottom-6 right-3 rounded-xl  z-9999 transition-all 
      ${
        showBanner
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0  translate-y-40 pointer-events-none"
      }
        `}
    >
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white flex">
            Privacy Preference <Cookie className="ml-2" />
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            I use cookies to understand how you interact with my portfolio. This
            helps me improve my work. Choice is yours!
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleConsent("granted")}
            className="flex-1 px-4 py-2.5 bg-(--highlightColor) text-white text-sm font-medium rounded-lg  transition-colors"
          >
            Accept
          </button>
          <button
            onClick={() => handleConsent("denied")}
            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Decline
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center">
          By clicking Accept, a unique anonymous ID will be stored for audit
          purposes.
        </p>
      </div>
    </div>
  );
}
