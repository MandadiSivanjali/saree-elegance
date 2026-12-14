"use client";
import { useEffect } from "react";

export default function LegacyScripts({ page }) {
  useEffect(() => {
    if (window.scriptsLoaded) return;
    window.scriptsLoaded = true;
    document.body.dataset.page = page;

    const load = (src) =>
      new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = resolve;
        document.body.appendChild(s);
      });

   load("/products.js?v=3")
      .then(() => page === "about" && load("https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"))
      .then(() => load("/script.js?v=3"))
      .then(() => document.dispatchEvent(new Event("DOMContentLoaded")));
  }, [page]);

  return null;
}