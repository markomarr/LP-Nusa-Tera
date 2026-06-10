"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

// Hook untuk mendeteksi scroll position
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollY;
}

// Hook untuk animasi counter angka
export function useCounterAnimation(
  targetValue: number,
  duration: number = 2000
) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * targetValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, targetValue, duration]);

  return { count, ref };
}

// Konstanta WhatsApp
export const WA_NUMBER = "6288200785504";
export const WA_MESSAGES = {
  hero: "Halo%20Nusa%20Tera%20Studio%2C%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20desain.",
  cta: "Halo%20Nusa%20Tera%20Studio%2C%20saya%20tertarik%20untuk%20mendiskusikan%20proyek%20desain%20saya.",
  floating: "Halo%2C%20saya%20ingin%20berkonsultasi%20dengan%20Nusa%20Tera%20Studio.",
};

export function getWhatsAppUrl(messageKey: keyof typeof WA_MESSAGES) {
  return `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGES[messageKey]}`;
}
