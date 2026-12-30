"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "@/lib/content";
import { AppointmentButton } from "./appointment-dialog";
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Remedium Law Firm home">
      <Image
        className="brand-emblem"
        src="/brand/remedium-emblem.png"
        alt=""
        width={76}
        height={76}
        priority
        sizes="(max-width: 767px) 58px, 76px"
      />
      <span>
        REMEDIUM<small>LAW FIRM</small>
      </span>
    </Link>
  );
}
export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);
  return (
    <header
      className={`site-header ${path === "/" ? "header-home" : "header-inner-page"}${scrolled ? " header-scrolled" : ""}`}
    >
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                (item.href === "/" ? path === "/" : path.startsWith(item.href))
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <AppointmentButton className="header-contact">
          Book a discussion
        </AppointmentButton>
        <button
          ref={toggle}
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        hidden={!open}
        className="mobile-nav"
        aria-label="Mobile navigation"
      >
        {[
          { href: "/", label: "Home" },
          ...nav,
          { href: "/contact", label: "Contact us" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={path === item.href ? "page" : undefined}
          >
            {item.label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
        <AppointmentButton
          className="mobile-booking-button"
          onClick={() => setOpen(false)}
        />
      </nav>
    </header>
  );
}
