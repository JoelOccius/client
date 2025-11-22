import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

export default function HeaderScroll() {
  const [msg, setMsg] = useState("");
  const [now, setNow] = useState(new Date());

  async function loadScroll() {
    try {
      // ✅ itilize endpoint ki fèt pou sa
      const r = await fetch(`${API}/public/header-scroll?page=home`, {
        headers: { "Cache-Control": "no-store" },
      });
      const data = await r.json();
      // API a retounen { id, text, is_active, updated_at }
      setMsg((data?.text || "").trim());
    } catch (e) {
      console.error("Echwe chaje header scroll:", e);
    }
  }

  useEffect(() => {
    loadScroll();
    const iv = setInterval(loadScroll, 60_000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1_000);
    return () => clearInterval(t);
  }, []);

  const dateText = now.toLocaleString(undefined, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-light text-dark py-1">
      <div className="container mx-auto px-2 flex items-center gap-1">
        {/* Gòch: mesaj ki defile */}
        <div className="relative overflow-hidden flex-1">
          {msg && (
            <div className="whitespace-nowrap animate-marquee">
              <span className="mx-4">{msg}</span>
            </div>
          )}
        </div>
        {/* Dwat: dat/lè */}
        <div className="text-xs sm:text-sm whitespace-nowrap opacity-90">
          {dateText}
        </div>
      </div>
    </div>
  );
}


 