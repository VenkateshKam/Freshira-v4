import { type ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUp, Heart, Leaf, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/store-context";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Categories", "/categories"],
  ["Services", "/services"],
  ["Journal", "/blog"],
] as const;

const footerColumns = [
  { title: "Discover", links: [["Our story", "/about"], ["Catalogue", "/products"], ["Categories", "/categories"], ["Services", "/services"], ["Customer stories", "/testimonials"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms-and-conditions"], ["Refund Policy", "/refund-policy"], ["Return Policy", "/return-policy"], ["Shipping Policy", "/shipping-policy"], ["Cancellation Policy", "/cancellation-policy"], ["Cookie Policy", "/cookie-policy"], ["Disclaimer", "/disclaimer"]] },
  { title: "Support", links: [["Contact Us", "/contact"], ["Frequently Asked Questions", "/faq"], ["Careers", "/careers"]] },
] as const;

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Freshira home"><span className={`relative grid h-10 w-10 place-items-center rounded-2xl shadow-soft transition duration-300 group-hover:-rotate-6 ${inverse ? "bg-gold-400 text-brand-950" : "bg-primary text-white"}`}><Leaf size={20} strokeWidth={2.5} /><span className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ${inverse ? "bg-white" : "bg-gold-400"}`} /></span><span className={`font-display text-[1.7rem] font-semibold tracking-[-0.04em] ${inverse ? "text-white" : "text-brand-950"}`}>freshira</span></Link>;
}

function NavLinks({ mobile = false, close }: { mobile?: boolean; close?: () => void }) {
  return <nav className={mobile ? "grid gap-1" : "hidden items-center gap-0.5 rounded-full border border-brand-100/80 bg-white/85 p-1.5 shadow-soft lg:flex"} aria-label="Primary navigation">
    {navItems.map(([label, path]) => <NavLink key={path} to={path} onClick={close} className={({ isActive }) => `rounded-full px-3.5 py-2.5 text-xs font-bold transition ${isActive ? "bg-brand-950 text-white shadow-sm" : "text-brand-800 hover:bg-brand-50 hover:text-primary"}`}>{label}</NavLink>)}
  </nav>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist } = useStore();
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return <header className="sticky top-0 z-50 relative overflow-hidden border-b border-brand-100/80 bg-[#FAF8F5]/90 backdrop-blur-xl">
    <span aria-hidden="true" className="pointer-events-none absolute -left-16 top-1/2 h-24 w-40 -translate-y-1/2 rounded-full bg-primary/5 blur-2xl animate-[pulse_5s_ease-in-out_infinite]" />
    <span aria-hidden="true" className="pointer-events-none absolute right-[18%] top-0 h-px w-24 bg-gradient-to-r from-transparent via-gold-400/70 to-transparent animate-[shimmer_6s_ease-in-out_infinite]" />
    <img aria-hidden="true" src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=520&q=70" className="pointer-events-none absolute -right-16 top-1/2 h-28 w-52 -translate-y-1/2 rounded-full object-cover opacity-[0.08] blur-[1px] saturate-75 animate-[pulse_8s_ease-in-out_infinite]" />
    <div className="container relative z-10 flex h-[76px] items-center justify-between gap-4"><Logo /><NavLinks /><div className="flex items-center gap-1"><Link to="/products" className="grid h-10 w-10 place-items-center rounded-full text-brand-800 transition hover:bg-brand-100 hover:text-primary" aria-label="Search products"><Search size={18} /></Link><Link to="/wishlist" className="relative grid h-10 w-10 place-items-center rounded-full text-brand-800 transition hover:bg-brand-100 hover:text-primary" aria-label="Wishlist"><Heart size={18} /><span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold-400 px-1 text-[9px] font-bold text-brand-950">{wishlist.length}</span></Link><Link to="/cart" className="relative grid h-10 w-10 place-items-center rounded-full bg-primary text-white shadow-sm transition hover:bg-brand-700" aria-label="Cart"><ShoppingBag size={17} /><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-400 px-1 text-[9px] font-bold text-brand-950">{cartCount}</span></Link><button type="button" onClick={() => setOpen((value) => !value)} className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-brand-800 lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X size={18} /> : <Menu size={19} />}</button></div></div>
    {open && <div className="border-t border-brand-100 bg-[#FAF8F5] px-4 py-4 shadow-card lg:hidden"><NavLinks mobile close={() => setOpen(false)} /><Link to="/contact" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-primary px-4 py-3 text-center text-sm font-bold text-white">Talk to Freshira</Link></div>}
  </header>;
}

export function Footer() {
  return <footer className="relative overflow-hidden border-t border-brand-800 bg-brand-950 text-brand-100"><div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[52px] border-gold-400/10" /><div className="container relative pt-14 sm:pt-20"><div className="grid gap-12 border-b border-brand-800 pb-12 lg:grid-cols-[1.4fr_1.8fr]"><div><Logo inverse /><p className="mt-6 max-w-sm text-sm leading-7 text-brand-200">Freshira connects more thoughtful sourcing, dependable operations, and better everyday food experiences.</p><a href="mailto:support@freshira.com" className="mt-4 inline-flex text-sm font-semibold text-gold-200 transition hover:text-white">support@freshira.com</a><div className="mt-6 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-brand-300"><span className="rounded-full border border-brand-700/80 px-3 py-1.5">Farm connected</span><span className="rounded-full border border-brand-700/80 px-3 py-1.5">Quality checked</span><span className="rounded-full border border-brand-700/80 px-3 py-1.5">Home delivered</span></div><Link to="/contact" className="mt-7 inline-flex rounded-full border border-gold-300/50 px-5 py-3 text-sm font-bold text-gold-200 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-gold-300 hover:text-brand-950 hover:shadow-card">Start a conversation</Link></div><div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">{footerColumns.map((column) => <div key={column.title}><h2 className="text-[11px] font-bold uppercase tracking-[.18em] text-gold-300">{column.title}</h2><ul className={`mt-5 ${column.title === "Legal" ? "grid grid-cols-2 gap-x-5 gap-y-3" : "space-y-3"}`}>{column.links.map(([label, path]) => <li key={path}><Link to={path} className="inline-flex text-sm text-brand-200 transition-all duration-300 hover:translate-x-1 hover:text-white">{label}</Link></li>)}</ul></div>)}</div></div><div className="flex flex-col gap-3 py-6 text-xs text-brand-400 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Freshira India Private Limited.</p><div className="flex gap-5"><Link to="/privacy-policy" className="transition hover:text-brand-100">Privacy</Link><Link to="/terms-and-conditions" className="transition hover:text-brand-100">Terms</Link><Link to="/cookie-policy" className="transition hover:text-brand-100">Cookies</Link></div></div></div></footer>;
}

function NatureCursor() {
  const [position, setPosition] = useState({ x: -40, y: -40 });
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setIsInteractive(Boolean((event.target as HTMLElement).closest("a, button, input, select, textarea, [role=button]")));
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return <span aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200 lg:flex ${isInteractive ? "scale-125 border-gold-300 bg-gold-400 text-brand-950 shadow-[0_0_24px_rgba(245,190,65,0.45)]" : "border-primary/40 bg-primary/15 text-primary"}`} style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)` }}><Leaf size={15} strokeWidth={2.4} /></span>;
}

export function Layout({ children }: { children: ReactNode }) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => { const onScroll = () => setShowTop(window.scrollY > 500); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  return <div className="min-h-screen overflow-x-hidden bg-[#FAF8F5]"><Header /><main>{children}</main><Footer /><NatureCursor />{showTop && <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-brand-950 text-white shadow-card transition hover:bg-primary" aria-label="Back to top"><ArrowUp size={18} /></button>}</div>;
}
