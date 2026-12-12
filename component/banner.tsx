<<<<<<< HEAD
import Image from "next/image";

import { gsap, useGSAP } from "@/gsapConfig";

import isMobile from "@/hook/windowResize";

export default function Banner() {
=======
"use client";

import Image from "next/image";

import { gsap, useGSAP } from "@/gsapConfig";
import { useState, useEffect } from "react";
import isMobile from "@/hook/windowResize";
import Cookies from "js-cookie";
export default function Banner() {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    // Show banner automatically if no consent has been saved yet
    const existing = Cookies.get("portfolio_consent");
    if (!existing) {
      setOpen(true);
    }

    const handleOpen = () => setOpen(true);
    window.addEventListener("cookie_open", handleOpen);
    return () => window.removeEventListener("cookie_open", handleOpen);
  }, []);

  const handleChoice = (status: "granted" | "denied") => {
    Cookies.set("portfolio_consent", JSON.stringify({ status }), {
      expires: 180,
      sameSite: "lax",
    });

    setOpen(false);
    window.dispatchEvent(new Event("cookie_update"));
  };
>>>>>>> 8524219 (project thumbnail updates)
  const mobile = isMobile();
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#banner",
        start: mobile ? "top top" : "top bottom",
        end: "bottom bottom",
        scrub: true,
      },
    });

    tl.to("#bannerBackgroundImg", {
      scale: 1.5,
      ease: "none",
    });
  });

  return (
    <div
      id="banner"
<<<<<<< HEAD
      className=" w-full h-100 sm:min-h-screen p-5 sm:p-15 relative flex items-center justify-center  rounded-4xl overflow-hidden"
=======
      className=" w-full h-100 sm:min-h-screen p-5 sm:p-15 relative flex items-center justify-center  rounded-4xl overflow-hidden will-change-transform"
>>>>>>> 8524219 (project thumbnail updates)
    >
      <Image
        src={`/images/bannerbackground.png`}
        fill
        sizes="100vw"
        className="-z-10"
        id="bannerBackgroundImg"
        alt="bannerBackgroundimg"
        loading="eager"
      />

      <h2 className="highlightFont text-4xl sm:text-6xl md:text-8xl text-center font-bold text-white">
        Let’s Create <br />{" "}
        <span className="ml-30 sm:ml-50">
          Something <br /> Amazing{" "}
          <span className="text-(--highlightColor)">.</span>
        </span>
      </h2>
    </div>
  );
}
