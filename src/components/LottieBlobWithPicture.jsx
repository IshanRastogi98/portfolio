"use client";
import { cn } from "@/lib/utils";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import React, { useEffect, useState } from "react";

const LottieBlobWithPicture = ({ display_picture_url, className = "", dpClassName = "" }) => {
  const rawDpUrl = display_picture_url;

  const dpUrl = rawDpUrl
    ? rawDpUrl.replace(
      "/upload/",
      "/upload/f_auto,q_auto:best,w_480,c_fill,g_auto/"
    )
    : "/display-picture.webp";

  const [dpLoaded, setDpLoaded] = useState(false);
  // pre-load DP to fade in nicely
  useEffect(() => {
    const img = new Image();
    img.src = dpUrl;
    img.onload = () => setDpLoaded(true);
  }, [dpUrl]);
  return (
    <div className={cn("relative", className)}>
      {/* soft background blob (underneath lottie) */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-700/30 to-fuchsia-500/18 blur-3xl -z-20" />

      {/* the dotlottie animation */}
      <div className="absolute inset-0 flex justify-center items-center">
        <DotLottieReact
          src="https://lottie.host/03d5e304-135a-4bc1-a177-a4f5b3dfdfe6/UxFX8UzZAM.lottie"
          loop
          speed={1.5}
          autoplay
          className="w-full h-full"
        />
      </div>

      {/* Display picture overlayed on top of the blob + lottie */}
      <img
        src={dpUrl}
        alt="Ishan Rastogi"
        className={cn(
          `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover
                cursor-pointer hover:scale-105
                ring-4 ring-white/10 shadow-xl transform transition-all duration-500
                ${dpLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`,
          dpClassName
        )}
        style={{ backdropFilter: "blur(6px)" }}
        loading="eager"
        aria-hidden={dpLoaded ? "false" : "true"}
      />
    </div>
  );
};

export default LottieBlobWithPicture;
