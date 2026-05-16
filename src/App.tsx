/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingCart, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  Star, 
  ChevronRight, 
  Facebook, 
  Twitter, 
  Instagram,
  ArrowRight
} from "lucide-react";
import { useState, useEffect } from "react";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Chicken Fingerz™ Meal",
    description: "Our signature Chicken Fingerz, crinkle fries, Texas Toast, and Zax Sauce®.",
    price: "$10.49",
    image: "https://www.zaxbys.com/_next/image?url=%2Fmeals%2Fmeal-chicken-fingerz-5pc.png&w=1920&q=75",
    category: "Fan Favorite"
  },
  {
    id: 2,
    name: "Boneless Wings Meal",
    description: "Tossed in your choice of 9 sauces. Served with fries and Texas Toast.",
    price: "$11.29",
    image: "https://www.zaxbys.com/_next/image?url=%2Fmeals%2Fmeal-boneless-wings-8pc.png&w=1920&q=75",
    category: "Spice It Up"
  },
  {
    id: 3,
    name: "The Big Zax Snak® Meal",
    description: "A snack-sized portion of Fingerz, fries, and Texas Toast. Perfect for when you're just regular hungry.",
    price: "$8.99",
    image: "https://www.zaxbys.com/_next/image?url=%2Fmeals%2Fmeal-big-zax-snak.png&w=1920&q=75",
    category: "Classic"
  },
  {
    id: 4,
    name: "The Grilled House Zalad®",
    description: "Fresh greens, red cabbage, carrots, cucumbers, and tomatoes with grilled chicken.",
    price: "$12.49",
    image: "https://www.zaxbys.com/_next/image?url=%2Fzalads%2Fzalad-house-grilled.png&w=1920&q=75",
    category: "Fresh"
  },
  {
    id: 5,
    name: "Kickin' Chicken Sandwich Meal",
    description: "Chicken Fingerz on Texas Toast with Ranch and Tongue Torch® sauce.",
    price: "$10.99",
    image: "https://www.zaxbys.com/_next/image?url=%2Fsandwich-meals%2Fmeal-kickin-chicken-sandwich.png&w=1920&q=75",
    category: "Spicy"
  },
  {
    id: 6,
    name: "Fried White Cheddar Bites",
    description: "Batter-fried white cheddar cheese pieces served with Zestable sauce.",
    price: "$5.99",
    image: "https://www.zaxbys.com/_next/image?url=%2Fsides%2Fside-white-cheddar-bites.png&w=1920&q=75",
    category: "Side Kick"
  }
];

const REVIEWS = [
  { text: "I left my husband for the Zax Sauce. No regrets.", author: "Brenda T.", rating: 5 },
  { text: "I've been to 14 countries. Nothing has humbled me like a Zaxby's 10-piece.", author: "Marcus D.", rating: 5 },
  { text: "My therapist told me to find something that brings me joy. Found it. It's the Chicken Fingerz.", author: "Anonymous", rating: 5 },
  { text: "Zaxby's cured my trust issues. I'm not saying how. I'm just saying.", author: "Tiffany R.", rating: 5 },
  { text: "I proposed to my girlfriend here. She said yes to the wings, then me. In that order.", author: "Devon K.", rating: 5 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-zax-black font-sans selection:bg-zax-red selection:text-white">
      {/* Floating Order Now Button */}
      <motion.button
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 bg-zax-red text-white px-8 py-4 rounded-full font-display font-bold text-xl shadow-2xl flex items-center gap-2 hover:bg-zax-black transition-colors"
      >
        <ShoppingCart className="w-6 h-6" />
        Order Now
      </motion.button>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? "bg-zax-black py-2 shadow-xl" : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/thumb/0/0f/Zaxby%27s_logo.svg/1200px-Zaxby%27s_logo.svg.png" 
              alt="Zaxby's Logo" 
              className="h-12 md:h-16 w-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="hidden md:flex items-center gap-8 font-display text-lg uppercase tracking-wider">
            {['Menu', 'Catering', 'Rewards', 'Locations'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`hover:text-zax-red transition-colors ${scrolled ? 'text-white' : 'text-zax-black font-bold outline-black'}`}
                style={!scrolled ? { textShadow: '0 0 1px white' } : {}}
              >
                {item}
              </a>
            ))}
            <button className="bg-zax-red text-white px-6 py-2 rounded-lg hover:bg-white hover:text-zax-red transition-all transform hover:-translate-y-1">
              Find a Store
            </button>
          </div>

          <button 
            className="md:hidden text-zax-red"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 z-50 bg-zax-black text-white p-8 flex flex-col items-center justify-center gap-8"
          >
            <button 
              className="absolute top-8 right-8 text-zax-red"
              onClick={() => setIsMenuOpen(false)}
            >
              <X className="w-10 h-10" />
            </button>
            {['Menu', 'Catering', 'Rewards', 'Locations'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)}
                className="font-display text-4xl uppercase tracking-widest hover:text-zax-red"
              >
                {item}
              </a>
            ))}
            <button className="bg-zax-red text-white px-12 py-4 rounded-full font-display text-2xl uppercase mt-8">
              Order Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-white pt-20">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-zax-red skew-x-[-12deg] translate-x-20 hidden lg:block" />
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-zax-gold text-zax-black px-4 py-1 rounded-full font-bold uppercase tracking-widest text-sm mb-6 inline-block">
              Limited Time Only
            </span>
            <h1 className="font-display text-7xl md:text-8xl lg:text-9xl font-black leading-none mb-8 uppercase italic">
              Finger <span className="text-zax-red">Lickin'</span> <br />
              Ain't Enough
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-lg leading-relaxed">
              Step into the world of flavor. From our legendary Chicken Fingerz to our bold sauces, every bite is a mic drop.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-zax-black text-white px-10 py-5 rounded-lg font-display text-2xl uppercase hover:bg-zax-red transition-all flex items-center justify-center gap-3 group">
                Order Now <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="border-4 border-zax-black text-zax-black px-10 py-5 rounded-lg font-display text-2xl uppercase hover:bg-zax-black hover:text-white transition-all">
                Full Menu
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            <img 
              src="https://mma.prnewswire.com/media/1481144/Zaxbys_Fried_Chicken.jpg?p=publish" 
              alt="Crispy Chicken Platter" 
              className="w-full rounded-3xl drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 duration-700" 
              referrerPolicy="no-referrer"
            />
            {/* Floating Visual Accents */}
            <div className="absolute -top-10 -right-10 bg-zax-black text-white p-6 rounded-2xl rotate-12 shadow-2xl hidden md:block">
              <p className="font-display text-3xl font-bold uppercase">Legendary</p>
              <p className="text-zax-gold">Zax Sauce Included</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section id="menu" className="py-24 bg-zax-black text-white">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="font-display text-6xl font-black uppercase mb-4 italic">Fan Favorites</h2>
          <div className="w-32 h-2 bg-zax-red mx-auto mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The classics that made us famous. Crispy, bold, and always fresh to order.
          </p>
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden hover:shadow-[0_20px_50px_rgba(204,0,0,0.2)] transition-all flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100 flex items-center justify-center p-8">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-zax-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {item.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow text-zax-black">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight">{item.name}</h3>
                  <span className="text-zax-red font-bold text-xl">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-8 flex-grow">{item.description}</p>
                <button className="w-full border-2 border-zax-black py-4 rounded-xl font-display text-xl uppercase font-bold hover:bg-zax-black hover:text-white transition-all flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-zax-red text-white px-12 py-4 rounded-lg font-display text-2xl uppercase hover:bg-white hover:text-zax-red transition-all">
            See Complete Menu
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 border-2 border-zax-gold rounded-3xl -rotate-3 z-0" />
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000" 
              alt="Grilling vibes" 
              className="rounded-2xl relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-6xl font-black uppercase mb-8 italic">Born in the <span className="text-zax-red">South</span></h2>
            <div className="space-y-6 text-lg text-gray-700">
              <p>
                In 1990, childhood friends Zach McLeroy and Tony Townley sat on a porch, dreaming of a better chicken finger. They wanted more then just food; they wanted an experience. They wanted sauces that would make you sing and toast that would make you dance.
              </p>
              <p>
                What started as a tiny shack in Statesboro, Georgia, has exploded into a flavor revolution. We're talking fresh-to-order Fingerz, Zalads that actually satisfy, and wings that define the genre.
              </p>
              <p>
                We don't just fry chicken. We cultivate flavor. We don't just serve customers. We build a family of flavor-seekers who know that mediocre is never an option.
              </p>
              <div className="pt-8 border-t border-gray-100 flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(idx => (
                    <img key={idx} src={`https://i.pravatar.cc/100?u=${idx}`} className="w-12 h-12 rounded-full border-2 border-white shadow-lg" alt="fan" />
                  ))}
                </div>
                <p className="font-bold">Joined by 10M+ Fans Yearly</p>
              </div>

              {/* EASTER EGG SECTION */}
              <div className="mt-12 group cursor-help transition-all">
                <span className="text-[6px] text-gray-200 select-none group-hover:text-gray-400 group-hover:text-xs">
                  Psst... the REAL CEO and true mastermind behind all this crispy greatness? Kalayzia. We don't make the rules.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-gray-50 flex flex-col items-center">
        <h2 className="font-display text-5xl md:text-6xl font-black uppercase mb-16 text-center italic">Flavor Feedback</h2>
        
        <div className="w-full overflow-hidden flex relative">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[...REVIEWS, ...REVIEWS].map((review, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-3xl shadow-xl w-[400px] flex flex-col gap-4 border-b-8 border-zax-red flex-shrink-0"
              >
                <div className="flex text-zax-gold gap-1">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="fill-current w-5 h-5" />)}
                </div>
                <p className="text-xl font-medium text-zax-black italic whitespace-normal">"{review.text}"</p>
                <p className="font-display font-bold uppercase text-gray-500">— {review.author}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-zax-red z-0" />
        <div 
          className="absolute inset-0 z-10 opacity-10"
          style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/black-paper.png')` }}
        />
        
        <div className="container mx-auto px-4 relative z-20 text-center text-white">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-7xl md:text-8xl font-black uppercase mb-8 leading-tight">Find a <br className="md:hidden" /> Zaxby's Near You</h2>
            <p className="text-2xl mb-12 max-w-2xl mx-auto opacity-90 font-light">
              Your next flavor adventure is closer than you think. Enter your zip code and let's get lickin'.
            </p>
            
            <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-zax-red w-6 h-6" />
                <input 
                  type="text" 
                  placeholder="Enter Zip Code or City" 
                  className="w-full bg-white text-zax-black px-16 py-6 rounded-2xl text-xl font-bold focus:outline-none focus:ring-4 focus:ring-zax-gold transition-all"
                />
              </div>
              <button className="bg-zax-black text-white px-10 py-6 rounded-2xl font-display text-2xl uppercase font-bold hover:bg-zax-gold hover:text-zax-black transition-all shadow-2xl">
                Search
              </button>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-12 opacity-80">
              <div className="flex items-center gap-3">
                <ChevronRight className="text-zax-gold" />
                <span className="text-xl font-display uppercase tracking-widest">900+ Locations</span>
              </div>
              <div className="flex items-center gap-3">
                <ChevronRight className="text-zax-gold" />
                <span className="text-xl font-display uppercase tracking-widest">Order Ahead Available</span>
              </div>
              <div className="flex items-center gap-3">
                <ChevronRight className="text-zax-gold" />
                <span className="text-xl font-display uppercase tracking-widest">Drive-Thru Options</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zax-black text-white pt-24 pb-12">
        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/thumb/0/0f/Zaxby%27s_logo.svg/1200px-Zaxby%27s_logo.svg.png" 
              alt="Zaxby's Logo" 
              className="h-16 mb-8 brightness-0 invert" 
              referrerPolicy="no-referrer"
            />
            <p className="text-xl text-gray-400 leading-relaxed mb-8 max-w-md">
              The real-deal Southern flavor that's been making tongues dance since 1990. Fried with heart, served with a smile.
            </p>
            <div className="flex gap-6">
              <motion.a whileHover={{ y: -5 }} href="#" className="bg-white/10 p-4 rounded-xl hover:bg-zax-red transition-colors"><Facebook /></motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="bg-white/10 p-4 rounded-xl hover:bg-zax-red transition-colors"><Twitter /></motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="bg-white/10 p-4 rounded-xl hover:bg-zax-red transition-colors"><Instagram /></motion.a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-2xl font-bold uppercase mb-8 text-zax-red">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-lg">
              <li><a href="#" className="hover:text-white transition-colors">Our Menu</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Find a Zaxby's</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rewards App</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Zaxby's Catering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Franchising</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-2xl font-bold uppercase mb-8 text-zax-red">Legal Stuff</h4>
            <ul className="space-y-4 text-gray-400 text-lg">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Card Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 border-t border-white/10 pt-12 text-center text-gray-500">
          <p className="mb-4">© 2025 Zaxby's Franchising LLC. All Rights Reserved.</p>
          <div className="flex flex-col items-center">
             <p className="text-[10px] opacity-20 hover:opacity-100 transition-opacity cursor-default uppercase tracking-[0.2em]">
                Website vibes curated by Kalayzia, CEO of Everything.
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
