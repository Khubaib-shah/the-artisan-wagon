import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const cols = [
  {
    title: "Explore Menu",
    links: [
      { name: "Appetizers", href: "#menu" },
      { name: "Main Courses", href: "#menu" },
      { name: "Signature Desserts", href: "#menu" },
      { name: "Private Selection Wines", href: "#menu" },
      { name: "Chef's Specials", href: "#menu" }
    ],
  },
  {
    title: "Information",
    links: [
      { name: "About Our Story", href: "#story" },
      { name: "The Artisan Team", href: "#story" },
      { name: "Careers", href: "#" },
      { name: "Contact Us", href: "#contact" },
      { name: "Gift Cards", href: "#" }
    ],
  },
  {
    title: "Experience",
    links: [
      { name: "Private Dining", href: "#" },
      { name: "Events & Catering", href: "#" },
      { name: "Reservations", href: "#reservations" },
      { name: "Loyalty Program", href: "#" },
      { name: "Galleria", href: "#gallery" }
    ],
  },
];

export const Footer = () => (
  <footer className="bg-dark-bg text-warm-bg pt-24 pb-12 border-t border-white/5">
    <div className="max-w-7xl !mx-auto px-6 lg:px-12">
      {/* Main Info Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-white/5 pb-20">
        
        {/* Brand Column - Luxury Identity */}
        <div className="flex flex-col gap-8 lg:col-span-1">
           <Link href="/" className="flex flex-col -gap-1">
             <span className="font-serif text-3xl tracking-widest text-white leading-none font-bold uppercase">
               The Artisan
             </span>
             <span className="font-sans text-xs font-black uppercase tracking-[0.5em] text-primary mt-1">
               Wagon
             </span>
           </Link>
           <p className="text-light-text text-sm leading-relaxed max-w-xs font-medium italic">
             "Crafting unforgettable culinary moments through heritage techniques and seasonal excellence."
           </p>
           <div className="flex items-center gap-6 mt-2">
              {[
                { name: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" 
                },
                { 
                  name: "Facebook", 
                  path: "M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z" 
                },
                { 
                  name: "Twitter", 
                  path: "M23.953 4.57c-.885.392-1.83.656-2.825.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" 
                }
              ].map((social, i) => (
                <Link key={i} href="#" aria-label={social.name} className="group overflow-hidden">
                   <svg className="w-4 h-4 fill-white opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all" viewBox="0 0 24 24">
                      <path d={social.path} />
                   </svg>
                </Link>
              ))}
           </div>
        </div>

        {/* Directory Columns */}
        {cols.map((col) => (
          <div key={col.title} className="flex flex-col gap-8">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.5em]">{col.title}</h4>
            <ul className="flex flex-col gap-4">
              {col.links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-light-text hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Hours & Presence */}
        <div className="flex flex-col gap-8 lg:col-span-1">
           <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.5em]">The Presence</h4>
           <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                 <p className="text-xs font-black uppercase tracking-widest text-white">New York</p>
                 <p className="text-sm text-light-text leading-relaxed">123 Culinary Drive, Gourmet District<br />New York, NY 10001</p>
              </div>
              <div className="flex flex-col gap-1">
                 <p className="text-xs font-black uppercase tracking-widest text-white">Inquiries</p>
                 <p className="text-sm text-light-text">+1 (555) 123-4567<br />hello@artisanwagon.com</p>
              </div>
           </div>
        </div>
      </div>

      {/* Operational Hours & Newsletter */}
      <div className="mt-20 flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-32">
        <div className="flex flex-col gap-8">
           <h4 className="text-[10px] font-black text-white/50 uppercase tracking-[0.5em]">Service Hours</h4>
           <ul className="flex flex-col gap-3 text-sm text-light-text">
              <li className="flex justify-between gap-12 border-b border-white/5 pb-2"><span>Mon - Thu</span> <span className="text-white font-bold italic">11:30 &mdash; 22:00</span></li>
              <li className="flex justify-between gap-12 border-b border-white/5 pb-2"><span>Fri - Sat</span> <span className="text-white font-bold italic">11:30 &mdash; 23:30</span></li>
              <li className="flex justify-between gap-12"><span>Sunday</span> <span className="text-white font-bold italic">10:00 &mdash; 21:00</span></li>
           </ul>
        </div>

        <div className="flex-1 w-full max-w-lg">
           <h4 className="text-[10px] font-black text-white/50 uppercase tracking-[0.5em] mb-8">The Circle</h4>
           <p className="text-sm font-medium text-light-text leading-relaxed italic mb-8">
              "Subscribe to receive notes on seasonal transitions and curated culinary events."
           </p>
           <div className="flex items-center gap-4 relative group px-3 py-2 bg-white/5 border-b border-white/10 focus-within:border-primary transition-all pr-4 pb-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent text-white placeholder-white/20 text-sm outline-none flex-1 py-4 font-medium"
              />
              <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">
                 Subscribe
              </button>
           </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <p>&copy; 2025 The Artisan Wagon.</p>
          <Link href="/auth/login" className="hover:text-primary transition-colors">Staff Entrance</Link>
        </div>
        <div className="flex items-center gap-4 bg-white/[0.02] px-6 py-2 rounded-full">
           <span>Michelin Recognized</span>
           <div className="w-1.5 h-1.5 rounded-full bg-primary" />
           <span>Crafting Excellence</span>
        </div>
      </div>
    </div>
  </footer>
);
