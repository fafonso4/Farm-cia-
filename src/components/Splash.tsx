"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Splash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onLoad = () => setVisible(false);
    if (typeof window !== "undefined") {
      if (document.readyState === "complete") {
        setVisible(false);
        return;
      }
      window.addEventListener("load", onLoad);
    }
    const t = setTimeout(() => setVisible(false), 1400);
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(t);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-4">
        <Image src="/logo-processing.png" alt="NhovaX" width={160} height={160} className="w-40 h-40" unoptimized />
        <div className="flex items-center gap-2 text-gray-400 text-xl">
          <span style={{ animation: "pulse 1s infinite", animationDelay: "0s" }}>●</span>
          <span style={{ animation: "pulse 1s infinite", animationDelay: "0.15s" }}>●</span>
          <span style={{ animation: "pulse 1s infinite", animationDelay: "0.3s" }}>●</span>
        </div>
      </div>
      <style>{`@keyframes pulse {0%{opacity:0.2}50%{opacity:1}100%{opacity:0.2}}`}</style>
    </div>
  );
}
