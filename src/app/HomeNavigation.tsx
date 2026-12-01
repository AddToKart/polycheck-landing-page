"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { WEB_APP_URL } from "@/lib/config";
import styles from "./landing.module.css";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#roles", label: "Who it’s for" },
  { href: "#questions", label: "FAQs" },
];

export default function HomeNavigation() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <a href="/" className={styles.brand} aria-label="PolyCheck home">
          <Image src="/polycheck-mark.webp" alt="" width={36} height={36} />
          <span>PolyCheck<span>.</span></span>
        </a>

        <nav className={styles.navLinks} aria-label="Main navigation">
          {links.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
        </nav>

        <div className={styles.navActions}>
          <button
            className={styles.iconButton}
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a className={styles.signIn} href={WEB_APP_URL}>
            Sign in <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className={styles.navDownload} href="#download">
            Get the app <ArrowDown size={15} aria-hidden="true" />
          </a>
          <button
            ref={toggle}
            className={`${styles.iconButton} ${styles.mobileToggle}`}
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="landing-mobile-menu"
            aria-expanded={open}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="landing-mobile-menu"
        className={styles.mobileMenu}
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map(({ href, label }) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href={WEB_APP_URL}>Sign in <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className={styles.mobileDownload} href="#download" onClick={() => setOpen(false)}>
          Get the Android app <ArrowDown size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
