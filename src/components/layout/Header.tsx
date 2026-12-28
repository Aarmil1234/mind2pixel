"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/content/site";
import { LogoMark } from "./Logo";
import styles from "./layout.module.css";

export function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) menuButton.current?.focus();
      setMenuOpen(false);
      setServicesOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, servicesOpen]);

  const current = (href: string) => (path === href ? "page" : undefined);

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={`container ${styles.headerRow}`}>
        <Link href="/" className={styles.brand} aria-label="Mind2Pixel home">
          <LogoMark size={36} />
          <span>Mind<b>2</b>Pixel</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" aria-label="Main" className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className={link.children && styles.hasChildren}>
                <Link href={link.href} aria-current={current(link.href)}>{link.label}</Link>
                {link.children && (
                  <>
                    <button
                      type="button"
                      className={styles.toggle}
                      aria-label="Show services"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" /></svg>
                    </button>
                    <ul className={`${styles.dropdown} ${servicesOpen ? styles.dropdownOpen : ""}`}>
                      {link.children.map((child) => (
                        <li key={child.href}><Link href={child.href} aria-current={current(child.href)}>{child.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
          <Link href="/contact-us/" className="button">Let's Talk <ArrowRight size={18} aria-hidden="true" /></Link>
        </nav>
      </div>
      <span className="progress" aria-hidden="true" />
    </header>
  );
}
