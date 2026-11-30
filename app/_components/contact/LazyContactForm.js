"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Das Formular (inkl. Validierung mit zod) wird erst geladen, wenn der Abschnitt
// in die Nähe des sichtbaren Bereichs kommt. Das hält die Startseite schlank.
const ContactForm = dynamic(() => import("./ContactForm"), { ssr: false });

export default function LazyContactForm() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Platzhalter mit ungefährer Formularhöhe, damit sich beim Laden nichts verschiebt
  return <div ref={ref} style={show ? undefined : { minHeight: 900 }}>{show && <ContactForm />}</div>;
}
