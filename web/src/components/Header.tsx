"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { brand, nav } from "@/content/site";
import { Mark } from "./Mark";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`header${solid || open ? " is-solid" : ""}`}>
      <div className="container header-row">
        <Link href="/" className="logo" aria-label={`${brand.name}, home`} onClick={() => setOpen(false)}>
          <Mark />
          <span className="logo-word">{brand.name}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a href="#enquire" className="btn btn-primary btn-small">
            Book a call
          </a>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className={`burger${open ? " is-open" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`drawer${open ? " is-open" : ""}`} hidden={!open}>
        <nav className="container drawer-nav" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a href="#enquire" className="btn btn-primary" onClick={() => setOpen(false)}>
            Book a free video call
          </a>
        </nav>
      </div>
    </header>
  );
}
