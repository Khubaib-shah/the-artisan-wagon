"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ChevronLeft, AlertCircle, Clock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { DishModal, DishItem } from "@/components/shared/DishModal";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const CATEGORIES = [
  { id: "starters",  label: "Starters",      number: "01" },
  { id: "entrees",   label: "The Entrées",    number: "02" },
  { id: "hearth",    label: "Hearth",         number: "03" },
  { id: "coastal",   label: "Coastal",        number: "04" },
  { id: "garden",    label: "The Garden",     number: "05" },
  { id: "patisserie",label: "Pâtisserie",     number: "06" },
];

const ALL_DISHES: (DishItem & { categoryId: string })[] = [
  // Starters
  { categoryId: "starters", name: "Truffle Consommé",         tag: "Starters",    price: "16.00", prepTime: "15 min", image: "/assets/images/menu/Image-4.png",  desc: "A crystal-clear broth infused with winter truffle and finished with gold leaf. Delicate, warming, and deeply refined.", category: "Starters" },
  { categoryId: "starters", name: "Summer Vegetable Salad",   tag: "Starters",    price: "14.00", prepTime: "8 min",  image: "/assets/images/menu/Image.png",    desc: "Vibrant seasonal greens, house-fermented vinegar, edible flowers, and a lemon-herb emulsion.", category: "Starters" },
  { categoryId: "starters", name: "Artisan Charcuterie",      tag: "Starters",    price: "22.00", prepTime: "5 min",  image: "/assets/images/deals/Right.png",   desc: "A rotating selection of hand-cured meats, house pickles, artisan bread, and aged farmhouse cheeses.", category: "Starters" },

  // Entrées
  { categoryId: "entrees",  name: "The Wagyu Club",           tag: "Premium",     price: "32.00", prepTime: "35 min", image: "/assets/images/deals/Right.png",   desc: "A3 Wagyu beef slow-cooked at 57°C, layered with aged cheddar and truffle aioli on 48-hour brioche.", category: "The Entrées" },
  { categoryId: "entrees",  name: "Signature Pesto Linguine", tag: "Modern",      price: "22.00", prepTime: "16 min", image: "/assets/images/menu/Image-2.png",  desc: "Freshly extruded linguine tossed in Genovese pesto, roasted pine nuts, and aged Parmigiano.", category: "The Entrées" },
  { categoryId: "entrees",  name: "Duck Confit",              tag: "Heritage",    price: "36.00", prepTime: "40 min", image: "/assets/images/menu/Image-1.png",  desc: "12-hour slow-braised duck leg, crispy skin, served with Puy lentils, lardons, and a red wine jus.", category: "The Entrées" },

  // Hearth
  { categoryId: "hearth",   name: "Neapolitan Hearth Pizza",  tag: "Tradition",   price: "24.50", prepTime: "22 min", image: "/assets/images/deals/right-1.png", desc: "900°F stone-fired crust with San Marzano tomatoes, buffalo burrata, and fresh basil.", category: "Hearth" },
  { categoryId: "hearth",   name: "Wagyu Smash Burger",       tag: "Hearth",      price: "28.00", prepTime: "18 min", image: "/assets/images/deals/Right.png",   desc: "Double smash patty, American cheese, caramelised onion, and secret sauce on a sesame brioche.", category: "Hearth" },
  { categoryId: "hearth",   name: "Wood-Fired Scallops",      tag: "Hearth",      price: "34.00", prepTime: "20 min", image: "/assets/images/menu/Image-3.png",  desc: "King scallops, char-kissed on the hearth, served with pea purée and crispy pancetta.", category: "Hearth" },

  // Coastal
  { categoryId: "coastal",  name: "Hand-Pulled Silk Noodles", tag: "Craft",       price: "26.50", prepTime: "20 min", image: "/assets/images/deals/left.png",    desc: "Ancient technique, modern soul. Hand-stretched noodles in a 6-hour broth with slow-braised short rib.", category: "Coastal" },
  { categoryId: "coastal",  name: "Coastal Scallops",         tag: "Coastal",     price: "38.00", prepTime: "25 min", image: "/assets/images/menu/Image.png",    desc: "Seared hand-dived scallops, coastal herb butter, samphire, and a smoked roe emulsion.", category: "Coastal" },
  { categoryId: "coastal",  name: "Lobster Bisque",           tag: "Coastal",     price: "29.00", prepTime: "20 min", image: "/assets/images/menu/Image-4.png",  desc: "A rich, deeply flavoured bisque of whole Atlantic lobster, finished with tarragon cream and a lobster claw.", category: "Coastal" },

  // Garden
  { categoryId: "garden",   name: "Organic Garden Bowl",      tag: "Sustainable", price: "19.50", prepTime: "12 min", image: "/assets/images/menu/Image-3.png",  desc: "Miso-glazed root vegetables, pickled grain, fresh greens, and tahini from our partner biodynamic farm.", category: "The Garden" },
  { categoryId: "garden",   name: "Harvest Bowl",             tag: "Seasonal",    price: "22.00", prepTime: "12 min", image: "/assets/images/menu/Image.png",    desc: "A celebration of hyper-local greens with house-crafted nutritional emulsions and roasted seeds.", category: "The Garden" },
  { categoryId: "garden",   name: "Wild Mushroom Risotto",    tag: "Garden",      price: "24.00", prepTime: "28 min", image: "/assets/images/menu/Image-2.png",  desc: "Hand-foraged wild mushrooms, Arborio rice stirred for 22 minutes, finished with truffle and Parmigiano.", category: "The Garden" },

  // Pâtisserie
  { categoryId: "patisserie",name: "Chocolate Delice",        tag: "Pâtisserie",  price: "14.00", prepTime: "10 min", image: "/assets/images/menu/Image-3.png",  desc: "70% Valrhona ganache, salted caramel, and a single-origin cocoa tuile. Refined, intense, unforgettable.", category: "Pâtisserie" },
  { categoryId: "patisserie",name: "Île Flottante",           tag: "Classic",     price: "12.00", prepTime: "8 min",  image: "/assets/images/menu/Image-1.png",  desc: "Soft meringue islands floating on vanilla crème anglaise, topped with a praline and a spun sugar crown.", category: "Pâtisserie" },
  { categoryId: "patisserie",name: "Seasonal Tart",           tag: "Pâtisserie",  price: "13.00", prepTime: "8 min",  image: "/assets/images/menu/Image-2.png",  desc: "A rotating selection depending on the season — always featuring house-made pastry and peak-ripeness fruit.", category: "Pâtisserie" },
];

export function MenuPageContent() {
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [activeCategory, setActiveCategory] = useState("starters");
  const { addToCart, setIsCartOpen, triggerFlyToCart, isOnline } = useStore();
  const searchParams = useSearchParams();

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && CATEGORIES.find(c => c.id === cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const handleQuickOrder = (e: React.MouseEvent, item: DishItem) => {
    e.stopPropagation();
    if (!isOnline) return;
    
    // Trigger animation
    triggerFlyToCart(item.image, e.clientX, e.clientY);
    
    addToCart(item, 1);
    // setIsCartOpen(true);
  };

  const visibleDishes = ALL_DISHES.filter(d => d.categoryId === activeCategory);
  const activeCat = CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-warm-bg flex flex-col">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-40 pb-16 bg-dark-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/assets/images/menu/Image-4.png" alt="" fill className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/" className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <ChevronLeft className="w-3 h-3" /> Home
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-primary text-[10px] font-black uppercase tracking-widest">The Menu</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Full Collection</span>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl text-white leading-[0.9] tracking-tight">
            The<br /><span className="italic text-primary">Menu</span>.
          </h1>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-0 z-50 bg-white border-b border-border-gray shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 flex items-center gap-3 px-6 py-5 border-b-2 transition-all text-[10px] font-black uppercase tracking-[0.3em] ${
                  activeCategory === cat.id
                    ? "border-primary text-primary"
                    : "border-transparent text-secondary-text hover:text-dark-text"
                }`}
              >
                <span className={`font-serif italic text-base font-bold ${activeCategory === cat.id ? "text-primary" : "text-border-gray"}`}>
                  {cat.number}
                </span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dishes Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Section header */}
          <div className="flex items-end justify-between mb-16 border-b border-border-gray pb-8">
            <div className="flex items-end gap-6">
              <span className="font-serif text-7xl italic font-bold text-border-gray/40 leading-none">{activeCat?.number}</span>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mb-2">Category</p>
                <h2 className="font-serif text-3xl md:text-4xl text-dark-text tracking-tight">{activeCat?.label}</h2>
              </div>
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest text-secondary-text hidden sm:block">
              {visibleDishes.length} dishes
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleDishes.map((dish, i) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedDish(dish)}
                className="group cursor-pointer bg-white border border-transparent hover:border-border-gray shadow-sm hover:shadow-xl transition-all"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden bg-neutral-bg">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
                    sizes="(max-width:640px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-dark-text">{dish.tag}</span>
                  </div>
                  {/* Quick order */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <button
                      onClick={(e) => handleQuickOrder(e, dish)}
                      disabled={!isOnline}
                      className="w-full bg-dark-bg/90 backdrop-blur-md text-white py-3 text-[9px] font-black uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      {isOnline ? "Order Now" : "Closed"}
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 flex flex-col gap-3">
                  <h3 className="font-serif text-xl text-dark-text tracking-tight group-hover:text-primary transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-secondary-text leading-relaxed line-clamp-2">{dish.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border-gray">
                    <span className="font-serif text-xl font-bold italic text-dark-text">${dish.price}</span>
                    <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-secondary-text">
                      <span>{dish.prepTime}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />

      {/* Aesthetic Closed Status - Fixed UI */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-3rem)] max-w-lg"
          >
            <div className="bg-dark-bg/95 backdrop-blur-2xl border border-white/10 p-5 flex items-center justify-between shadow-2xl relative overflow-hidden">
              {/* Background accent line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-red-500/30" />
              
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 relative">
                  <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" />
                  <Clock className="w-5 h-5 relative z-10" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-1">Kitchen is Resting</h4>
                  <p className="text-[9px] font-medium text-white/50 uppercase tracking-[0.15em] leading-relaxed">
                    Orders are currently paused. We resume tomorrow at 10 AM.
                  </p>
                </div>
              </div>
              
              <div className="hidden sm:block border-l border-white/10 pl-6 ml-6">
                 <div className="flex flex-col items-end whitespace-nowrap">
                    <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Status</span>
                    <span className="text-[9px] font-black text-red-400 uppercase tracking-[0.2em]">OFFLINE</span>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={null}>
      <MenuPageContent />
    </Suspense>
  );
}
