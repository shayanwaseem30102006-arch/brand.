'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, User, LayoutGrid, Info, Clock, Search, Shirt, ArrowDownWideNarrow, ShieldCheck, Zap, Globe, Send, ChevronRight } from 'lucide-react';
import { useCart } from './components/CartSystem';
import Logo from './components/Logo';

export default function StoreFront({ products }: { products: any[] }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Pull in the cart engine
  const { cartCount, setIsCartOpen, addToCart } = useCart();

  const [isVideoEnded, setIsVideoEnded] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const filteredProducts = (products || []).filter((product) => {
    const title = (product.title || '').toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = title.includes(query);
    
    const matchesCategory = selectedCategory === 'All' || 
                           (product.category && product.category.toLowerCase() === selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const titleA = (a.title || '').trim();
    const titleB = (b.title || '').trim();
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name-asc':
        return titleA.localeCompare(titleB);
      case 'name-desc':
        return titleB.localeCompare(titleA);
      case 'newest':
        return new Date(b._createdAt || 0).getTime() - new Date(a._createdAt || 0).getTime();
      default:
        return 0;
    }
  });

  const displayProducts = sortedProducts.slice(0, visibleCount);

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };

  const menuLinks = [
    { name: 'Collections', href: '/', icon: <LayoutGrid size={20} /> },
    { name: 'Media Forge', href: '/forge', icon: <Shirt size={20} /> },
    { name: 'Account', href: '/account', icon: <User size={20} /> },
    { name: 'Orders', href: '/orders', icon: <Clock size={20} /> },
    { name: 'About', href: '/about', icon: <Info size={20} /> },
  ];

  const categories = ['All', 'Men', 'Women', 'Kids'];

  if (!isMounted) {
    return <div className="min-h-screen bg-white"></div>;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white overflow-x-hidden">
      
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[150] bg-white/95 flex flex-col items-center justify-center text-slate-900"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-8 p-3 rounded-full bg-slate-50 hover:bg-black hover:text-white transition-all duration-300 border border-slate-100">
              <X size={24} />
            </button>
            
            <div className="flex flex-col md:flex-row gap-16 md:gap-32 w-full max-w-5xl px-12">
              {/* MOBILE SEARCH (Top of menu) */}
              <div className="md:hidden w-full mb-8">
                <div className="relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                    <Search size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 text-slate-900 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:border-black transition-all"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-black"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>

              {/* CATEGORIES SECTION */}
              <motion.div variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col gap-4 text-left">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-4">Categories</h3>
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    variants={fadeUp}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsMenuOpen(false);
                    }}
                    className={`text-4xl md:text-6xl font-black tracking-tighter transition-all flex items-center gap-4 group ${selectedCategory === cat ? 'text-slate-950' : 'text-slate-200 hover:text-slate-400'}`}
                  >
                    {cat}
                    {selectedCategory === cat && <motion.div layoutId="activeCat" className="w-3 h-3 bg-black rounded-full" />}
                  </motion.button>
                ))}
              </motion.div>

              {/* NAVIGATION LINKS */}
              <motion.div variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col gap-6 text-left border-l border-slate-100 pl-16">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Navigation</h3>
                {menuLinks.map((link, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <Link 
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-4 text-2xl font-bold tracking-tight hover:text-slate-500 transition-colors py-1 group text-slate-800"
                    >
                      <span className="text-slate-300 group-hover:text-black transition-colors">{link.icon}</span>
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION WITH CINEMATIC VIDEO */}
      <div className={`relative ${searchQuery === '' ? 'min-h-screen' : 'h-auto pb-12'} bg-black overflow-hidden flex flex-col transition-all duration-700`}>
        
        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            playsInline
            onEnded={() => setIsVideoEnded(true)}
            className={`w-full h-full object-cover transition-all duration-[2000ms] ease-in-out ${isVideoEnded ? 'scale-110 blur-[30px] opacity-60' : 'scale-100 blur-0 opacity-100'}`}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          {/* Permanent subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
        </div>

        {/* CONTENT (Z-10) */}
        <div className="relative z-10 flex flex-col flex-1">
          <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
            className={`sticky top-0 flex items-center justify-between px-6 py-6 md:px-12 border-b transition-all duration-1000 ${isVideoEnded ? 'bg-slate-950/80 backdrop-blur-xl border-white/10' : 'bg-transparent border-transparent'} gap-4 text-white z-[100]`}
          >
            {/* ... (internal header glows) ... */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
              <motion.div
                animate={{
                  x: [-20, 20, -20],
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-50%] left-[-10%] w-[40vw] h-[200%] rounded-full"
                style={{
                  background: "radial-gradient(circle, #64748b 0%, transparent 70%)",
                  filter: "blur(60px)",
                }}
              />
              <motion.div
                animate={{
                  x: [20, -20, 20],
                  scale: [1.2, 1, 1.2],
                  opacity: [0.15, 0.35, 0.15],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-50%] right-[-10%] w-[35vw] h-[200%] rounded-full"
                style={{
                  background: "radial-gradient(circle, #94a3b8 0%, transparent 70%)",
                  filter: "blur(50px)",
                }}
              />
            </div>

            <div className="relative z-10 flex-1 flex items-center gap-8">
              <button onClick={() => setIsMenuOpen(true)} className="p-1 hover:text-slate-300 transition-colors flex items-center gap-2 group text-white">
                <Menu size={28} />
                <span className="hidden md:block text-xs font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform">Menu</span>
              </button>
              
              <div className="brightness-0 invert">
                <Logo />
              </div>
            </div>

            <div className="relative z-10 flex-[2] max-w-lg hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full py-2.5 pl-12 pr-12 focus:outline-none focus:border-white transition-all placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-end gap-2">
              {/* MOBILE SEARCH ICON */}
              <div className="md:hidden flex items-center">
                 <button onClick={() => setIsMenuOpen(true)} className="p-2 text-white">
                   <Search size={24} />
                 </button>
              </div>

              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative z-10 flex items-center gap-2 p-3 rounded-full hover:bg-white/10 transition-colors"
              >
                <ShoppingBag size={24} className="text-white" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-white text-black text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </motion.nav>

          {searchQuery === '' && isVideoEnded && (
            <header className="relative px-6 flex-1 max-w-7xl mx-auto flex flex-col items-center justify-center text-center -mt-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="z-10 p-12 rounded-[4rem]"
              >
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-7xl md:text-[11rem] font-black tracking-tighter mb-4 text-white uppercase leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
                >
                  {selectedCategory === 'All' ? 'Elevate.' : selectedCategory + '.'} <br />
                  <span className="font-light italic text-slate-200 normal-case text-4xl md:text-7xl drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                    {selectedCategory === 'All' ? 'Premium Style.' : 'Curated Choice.'}
                  </span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="text-white max-w-2xl text-xl md:text-2xl font-bold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,1)] bg-black/20 backdrop-blur-sm py-4 px-8 rounded-full inline-block mx-auto"
                >
                  Discover our latest seasonal apparel. Designed for comfort, crafted for style.
                </motion.p>
              </motion.div>
            </header>
          )}
        </div>
      </div>

      <section className={`relative z-10 px-6 pb-24 md:px-12 max-w-[1400px] mx-auto bg-white ${searchQuery !== '' ? 'pt-12' : ''}`}>
        
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4 border-b border-slate-100 pb-8">
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">
              {searchQuery ? 'Results' : selectedCategory}
            </h2>
            <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">{filteredProducts.length} items</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex gap-4">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'text-black border-b-2 border-black pb-1' : 'text-slate-400 hover:text-slate-600 pb-1'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-100">
              <ArrowDownWideNarrow size={16} className="text-slate-400 ml-2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-600 text-xs font-black uppercase tracking-widest focus:outline-none appearance-none cursor-pointer pr-4 pl-1"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price Low</option>
                <option value="price-high">Price High</option>
                <option value="name-asc">A-Z</option>
                <option value="name-desc">Z-A</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-32 text-slate-400">
            <Shirt size={48} className="mx-auto mb-6 opacity-20" />
            <p className="text-xl font-bold uppercase tracking-widest">No pieces found</p>
          </div>
        )}

        <motion.div 
          key={searchQuery + sortBy + selectedCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
        >
          {displayProducts.map((product) => (
            <motion.div 
              key={product.title} 
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="group relative flex flex-col bg-white overflow-hidden"
            >
              <Link href={`/product/${product.slug?.current}`}>
                <div className="aspect-[3/4] overflow-hidden bg-slate-50 relative cursor-pointer rounded-2xl border border-slate-100 group-hover:border-slate-300 transition-all duration-700">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.title} 
                      crossOrigin="anonymous"
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-1000 ease-out" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 font-medium italic">No Image</div>
                  )}
                  {product.category && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                      {product.category}
                    </div>
                  )}
                </div>
              </Link>
              
              <div className="pt-6 flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-slate-600 transition-colors line-clamp-1 flex-1 uppercase tracking-tight">
                    {product.title}
                  </h3>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{product.category || 'Premium'}</p>
                  <p className="text-lg font-black text-slate-950">Rs. {product.price}</p>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart({
                      id: product.slug?.current || product.title,
                      title: product.title,
                      price: product.price,
                      imageUrl: product.imageUrl,
                      quantity: 1
                    });
                  }}
                  className="mt-6 w-full bg-slate-950 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all duration-300 active:scale-95 shadow-xl shadow-slate-100 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                >
                  Quick Add
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length > visibleCount && (
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-24 flex justify-center">
            <button onClick={handleLoadMore} className="px-12 py-5 rounded-full border-2 border-slate-100 text-slate-900 font-black uppercase tracking-[0.2em] text-xs hover:border-black transition-all duration-300 active:scale-95 shadow-sm">
              Explore More
            </button>
          </motion.div>
        )}
      </section>

      {/* --- FEATURES SECTION --- */}
      {searchQuery === '' && (
        <section className="bg-slate-50 border-t border-b border-slate-100 py-32">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-20">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center text-slate-900 mb-8 shadow-xl rotate-3">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Premium Quality</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Each piece is crafted from the finest materials, ensuring durability and timeless style for years to come.</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center text-slate-900 mb-8 shadow-xl -rotate-3">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Fast Delivery</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Our global logistics network ensures your selected apparel arrives at your doorstep with peak efficiency.</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center text-slate-900 mb-8 shadow-xl rotate-6">
                <Globe size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Global Reach</h3>
              <p className="text-slate-500 leading-relaxed font-medium">We ship to over 150 countries, bringing premium fashion to a global community of style enthusiasts.</p>
            </motion.div>
          </div>
        </section>
      )}

      {/* --- NEWSLETTER SECTION --- */}
      {searchQuery === '' && (
        <section className="py-40 px-6 bg-white relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-black tracking-tighter mb-6 text-slate-950 uppercase">Join The List.</h2>
            <p className="text-xl text-slate-400 mb-12 font-medium tracking-tight">Subscribe to receive exclusive access to upcoming collections, private events, and seasonal drops.</p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                required
                className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 text-slate-900 focus:outline-none focus:border-slate-400 transition-colors placeholder:text-slate-400 font-medium"
              />
              <button 
                type="submit" 
                className="bg-slate-950 text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 shadow-2xl shadow-slate-200"
              >
                <Send size={18} />
                Join Now
              </button>
            </form>
          </div>
        </section>
      )}

    </div>
  );
}
