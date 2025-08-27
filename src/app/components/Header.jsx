"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Menu, X, Download, Sparkles, Code2 } from "lucide-react";
import Link from "next/link"; // Import Link from next/link

export default function PortfolioHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative overflow-hidden">
      {/* Animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#02010f] via-[#040d2a] to-black" />
        {/* radial glows */}
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        {/* animated grid */}
        <motion.div
          initial={{ backgroundPositionX: 0 }}
          animate={{ backgroundPositionX: [0, 64, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Top nav */}
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.div
              initial={{ scale: 0, rotate: -20, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 10 }}
              className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-white shadow-[0_6px_40px_-6px_rgba(236,72,153,0.45)]"
            >
              <Code2 className="h-6 w-6" />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white backdrop-blur"
            >
              portfolio
            </motion.span>
          </div>
          <span className="text-lg font-semibold tracking-wide text-white/90">Sardar Saadi</span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {[
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
            { label: "Experience", href: "#experience" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              scroll={true} // Enable smooth scrolling for anchor links
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            scroll={true}
            className="group inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Let's Talk <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((s) => !s)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {[
              { label: "Projects", href: "#projects" },
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                scroll={true}
                onClick={() => setOpen(false)}
                className="px-5 py-4 text-sm font-medium text-white/80 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Hero */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-8">
        <div className="relative">
          {/* floating badge */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" /> Building ambitious web apps
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Full‑Stack Developer crafting
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent"> delightful experiences</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-base text-white/70 md:text-lg"
          >
            I design and build performant, scalable products with Next.js, TypeScript, Tailwind, and MongoDB. Shipping pixel‑perfect UIs with clean, maintainable code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="#projects"
              scroll={true}
              className="group inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-black shadow-lg shadow-white/20 transition hover:shadow-xl hover:shadow-white/30"
            >
              View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href="/cv.pdf"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a
              href="mailto:you@example.com"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" /> Say Hello
            </a>
          </motion.div>

          {/* socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-6 flex items-center gap-4"
          >
            <a href="https://github.com/yourusername" className="text-white/70 transition hover:text-white" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/yourusername" className="text-white/70 transition hover:text-white" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        {/* Right visual card */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/20 blur-2xl" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-fuchsia-400/20 blur-2xl" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/60">Currently working on</p>
                <p className="mt-1 text-lg font-bold text-white">StockMaster Dashboard</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/70">Next.js • MongoDB</span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Next.js", value: 92 },
                { label: "TypeScript", value: 86 },
                { label: "Tailwind", value: 95 },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between text-sm text-white/80">
                    <span>{s.label}</span>
                    <span>{s.value}%</span>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.value}%` }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-400"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm text-white/80">
                "Turning complex ideas into elegant interfaces with performance at the core."
              </p>
            </div>
          </motion.div>

          {/* Floating cards */}
         

          
        </div>
      </section>

      {/* bottom subtle divider */}
      <div className="mx-auto mb-2 w-full max-w-7xl px-4 md:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </header>
  );
}