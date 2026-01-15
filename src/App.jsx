import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Filter, Star, ChevronDown, Leaf, Award, ShieldCheck, Heart, Trash2, Plus, Minus, ArrowRight, Sprout, History, Users, Sun, Truck, Tag, Package, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

/* Mock Data based on Organic Mart's product catalog */
const PRODUCTS = [
  {
    id: 1,
    name: "A2 Desi Cow Bilona Ghee",
    category: "Ghee",
    price: 1190,
    originalPrice: 1690,
    rating: 4.9,
    reviews: 128,
    image: "/api/placeholder/400/400",
    color: "bg-amber-100",
    badge: "Best Seller",
    description: "Hand-churned, traditional Vedic bilona method."
  },
  {
    id: 2,
    name: "Himalayan Multifloral Honey",
    category: "Honey",
    price: 630,
    originalPrice: 990,
    rating: 4.8,
    reviews: 45,
    image: "/api/placeholder/400/400",
    color: "bg-yellow-100",
    badge: "100% Raw",
    description: "Unprocessed nectar from the Himalayan valleys."
  },
  {
    id: 3,
    name: "Buffalo Bilona Ghee",
    category: "Ghee",
    price: 890,
    originalPrice: 1145,
    rating: 4.7,
    reviews: 62,
    image: "/api/placeholder/400/400",
    color: "bg-stone-100",
    badge: null,
    description: "Rich in calcium and magnesium. Creamy texture."
  },
  {
    id: 4,
    name: "Kachi Ghani Mustard Oil",
    category: "Oils",
    price: 590,
    originalPrice: 790,
    rating: 4.8,
    reviews: 33,
    image: "/api/placeholder/400/400",
    color: "bg-orange-50",
    badge: "Cold Pressed",
    description: "Pungent aroma and authentic flavor for Indian cooking."
  },
  {
    id: 5,
    name: "Green Chilli Pickle",
    category: "Pickles",
    price: 640,
    originalPrice: 670,
    rating: 4.6,
    reviews: 18,
    image: "/api/placeholder/400/400",
    color: "bg-green-100",
    badge: "No Preservatives",
    description: "Traditional Rajasthani recipe with hand-picked chillies."
  },
  {
    id: 6,
    name: "Raw Mustard Honey",
    category: "Honey",
    price: 550,
    originalPrice: 990,
    rating: 4.7,
    reviews: 29,
    image: "/api/placeholder/400/400",
    color: "bg-yellow-50",
    badge: null,
    description: "Crystalized natural honey with mild mustard notes."
  },
  {
    id: 7,
    name: "Kair Pickle (Rajasthani)",
    category: "Pickles",
    price: 670,
    originalPrice: 890,
    rating: 4.9,
    reviews: 24,
    image: "/api/placeholder/400/400",
    color: "bg-red-50",
    badge: "Rare Find",
    description: "Authentic desert berry pickle made with mustard oil."
  },
  {
    id: 8,
    name: "Gond Laddu",
    category: "Sweets",
    price: 750,
    originalPrice: 850,
    rating: 4.8,
    reviews: 12,
    image: "/api/placeholder/400/400",
    color: "bg-orange-100",
    badge: "Winter Special",
    description: "Energy booster made with Desi Ghee and dry fruits."
  }
];

const CATEGORIES = ["All", "Ghee", "Honey", "Oils", "Pickles", "Sweets"];

export default function App() {
  const [currentView, setCurrentView] = useState("home"); // 'home' | 'shop' | 'story' | 'wholesale'
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Form State for Wholesale
  const [wholesaleForm, setWholesaleForm] = useState({
    name: '', business: '', email: '', phone: '', message: ''
  });

  // Navigation Helper
  const navigateTo = (view, category = "All") => {
    setCurrentView(view);
    setActiveCategory(category);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Search Input
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 0 && currentView !== 'shop') {
      setCurrentView('shop');
    }
  };

  // Filter products based on category and search
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cart Functions
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Reusable Product Card Component
  const ProductCard = ({ product }) => (
    <div className="group bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-xl hover:border-amber-100 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Image Area */}
      <div className={`relative h-64 ${product.color} overflow-hidden`}>
        {product.badge && (
          <span className="absolute top-3 left-3 bg-stone-900 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
            {product.badge}
          </span>
        )}
        <div className="w-full h-full flex items-center justify-center text-stone-400 group-hover:scale-105 transition-transform duration-500">
            {/* Placeholder content since we don't have real images */}
            <div className="text-center p-6">
                <div className="text-6xl mb-2 opacity-50">
                    {product.category === 'Ghee' ? '🧈' : 
                     product.category === 'Honey' ? '🍯' : 
                     product.category === 'Oils' ? '🌻' : 
                     product.category === 'Sweets' ? '🍬' : '🌶️'}
                </div>
                <span className="font-serif italic text-stone-500 opacity-60">Organic Mart {product.category}</span>
            </div>
        </div>
        {/* Quick Add Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); addToCart(product); }}
          className="absolute bottom-4 right-4 bg-white text-stone-900 p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-amber-600 hover:text-white"
        >
          <ShoppingBag size={20} />
        </button>
      </div>

      {/* Details Area */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-stone-600">{product.rating}</span>
            <span className="text-xs text-stone-400">({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-bold text-stone-900 text-lg mb-1 leading-tight group-hover:text-amber-700 transition-colors cursor-pointer">
          {product.name}
        </h3>
        <p className="text-xs text-stone-500 mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-stone-400 line-through">₹{product.originalPrice}</span>
            <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); addToCart(product); }}
            className="text-sm font-semibold text-amber-700 hover:text-amber-800 hover:underline decoration-2 underline-offset-4"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 -ml-2 text-stone-600 hover:text-amber-700">
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl">O</div>
              <div>
                <span className="font-serif text-2xl font-bold text-stone-900 tracking-tight">Organic Mart</span>
                <p className="text-[10px] text-amber-700 font-medium tracking-widest uppercase hidden sm:block">Purity Meets Tradition</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => navigateTo('home')} className={`text-sm font-medium transition-colors ${currentView === 'home' ? 'text-amber-700 font-bold' : 'text-stone-600 hover:text-amber-700'}`}>
                Home
              </button>
              <button onClick={() => navigateTo('shop')} className={`text-sm font-medium transition-colors ${currentView === 'shop' ? 'text-amber-700 font-bold' : 'text-stone-600 hover:text-amber-700'}`}>
                Shop
              </button>
              <button onClick={() => navigateTo('story')} className={`text-sm font-medium transition-colors ${currentView === 'story' ? 'text-amber-700 font-bold' : 'text-stone-600 hover:text-amber-700'}`}>
                Our Story
              </button>
              <button onClick={() => navigateTo('wholesale')} className={`text-sm font-medium transition-colors ${currentView === 'wholesale' ? 'text-amber-700 font-bold' : 'text-stone-600 hover:text-amber-700'}`}>
                Wholesale
              </button>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-stone-100 border-none rounded-full py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-amber-500 w-48 transition-all focus:w-64"
                  value={searchQuery}
                  onChange={handleSearch}
                />
                <Search className="absolute right-3 top-2.5 text-stone-400 w-4 h-4" />
              </div>
              
              <button 
                className="relative p-2 text-stone-600 hover:text-amber-700 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={24} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-amber-600 rounded-full">
                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 p-4 space-y-3 shadow-lg">
             <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-stone-100 border border-stone-200 rounded-lg py-2 px-4 text-sm mb-4"
                  value={searchQuery}
                  onChange={handleSearch}
              />
            <button onClick={() => navigateTo('home')} className="block w-full text-left text-base font-medium text-stone-700 hover:text-amber-700 py-2">Home</button>
            <button onClick={() => navigateTo('shop')} className="block w-full text-left text-base font-medium text-stone-700 hover:text-amber-700 py-2">Shop</button>
            <button onClick={() => navigateTo('story')} className="block w-full text-left text-base font-medium text-stone-700 hover:text-amber-700 py-2">Our Story</button>
            <button onClick={() => navigateTo('wholesale')} className="block w-full text-left text-base font-medium text-stone-700 hover:text-amber-700 py-2">Wholesale</button>
          </div>
        )}
      </nav>

      {/* --- CONTENT AREA --- */}
      
      {currentView === 'home' && (
        <div className="animate-fade-in">
          {/* Hero Section */}
          <div className="relative bg-stone-900 overflow-hidden">
            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1623855244183-52fd8d3ce2f7?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 text-amber-200 text-sm font-semibold mb-6">
                <Award size={16} /> <span>100% Vedic Bilona Method</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                The Golden Elixir of <br/> <span className="text-amber-400">Health & Tradition</span>
              </h1>
              <p className="text-stone-200 max-w-2xl text-lg mb-8">
                Experience the purity of A2 Desi Cow Ghee and organic staples, sourced directly from trusted Indian farms to your kitchen.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => navigateTo('shop', 'Ghee')}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-amber-600/30"
                >
                  Shop Ghee
                </button>
                <button 
                  onClick={() => navigateTo('story')}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-full font-semibold transition-all"
                >
                  Our Process
                </button>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="bg-amber-50 border-b border-amber-100">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  { icon: Leaf, text: "100% Organic" },
                  { icon: ShieldCheck, text: "Lab Tested Purity" },
                  { icon: Heart, text: "Cruelty Free" },
                  { icon: Award, text: "Traditional Method" },
                ].map((Badge, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 text-amber-900/80">
                    <Badge.icon size={28} className="text-amber-600" />
                    <span className="font-semibold text-sm">{Badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bestsellers Preview */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-stone-900">Bestsellers</h2>
              <button 
                onClick={() => navigateTo('shop')}
                className="group flex items-center gap-2 text-amber-700 font-medium hover:text-amber-800"
              >
                View Shop <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRODUCTS.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentView === 'shop' && (
        <div className="animate-fade-in">
           {/* Shop Header */}
           <div className="bg-white border-b border-stone-200">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
               <h1 className="text-4xl font-serif font-bold text-stone-900 mb-4">Our Collection</h1>
               <p className="text-stone-500 max-w-2xl">
                 Browse our complete range of ethically sourced, handcrafted organic products. 
                 From our signature Bilona Ghee to raw honeys and authentic pickles.
               </p>
             </div>
           </div>

           {/* Shop Content */}
           <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters (Desktop) / Top Filters (Mobile) */}
              <div className="w-full lg:w-64 flex-shrink-0">
                <div className="sticky top-24 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-stone-800 font-bold">
                    <Filter size={18} /> Filters
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2">Category</h4>
                    <button
                        onClick={() => setActiveCategory('All')}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === 'All' ? 'bg-amber-50 text-amber-700 font-semibold' : 'text-stone-600 hover:bg-stone-50'}`}
                      >
                        All Products
                    </button>
                    {CATEGORIES.filter(c => c !== 'All').map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat ? 'bg-amber-50 text-amber-700 font-semibold' : 'text-stone-600 hover:bg-stone-50'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-stone-100">
                    <h4 className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-3">Price Range</h4>
                    <div className="space-y-2 text-sm text-stone-600">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-amber-600 focus:ring-amber-500" /> 
                        Under ₹500
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-amber-600 focus:ring-amber-500" /> 
                        ₹500 - ₹1000
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-amber-600 focus:ring-amber-500" /> 
                        Above ₹1000
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              <div className="flex-1">
                <div className="mb-6 flex justify-between items-center">
                  <span className="text-stone-500 text-sm">Showing {filteredProducts.length} results {activeCategory !== 'All' ? `in ${activeCategory}` : ''}</span>
                  {/* Sort Dropdown Placeholder */}
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <span>Sort by:</span>
                    <select className="bg-transparent border-none font-medium focus:ring-0 cursor-pointer">
                      <option>Featured</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Best Selling</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-20 bg-stone-50 rounded-xl border border-dashed border-stone-300">
                    <Search size={48} className="mx-auto text-stone-300 mb-4" />
                    <h3 className="text-xl font-medium text-stone-600">No products found</h3>
                    <p className="text-stone-500 mb-6">Try adjusting your search or filters.</p>
                    <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className="text-amber-600 font-semibold hover:underline">Clear all filters</button>
                  </div>
                )}
              </div>
            </div>
           </main>
        </div>
      )}

      {currentView === 'story' && (
        <div className="animate-fade-in">
          {/* Story Hero */}
          <div className="relative h-[60vh] bg-stone-900 flex items-center justify-center text-center px-4">
             <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1544253396-613d9a5b4260?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed"></div>
             <div className="relative z-10 max-w-3xl mx-auto">
               <h1 className="text-5xl font-serif font-bold text-white mb-6">Preserving the <br/> Wisdom of the Vedas</h1>
               <p className="text-xl text-stone-200">
                 Organic Mart isn't just a brand; it's a movement back to the roots. We bridge the gap between ancient Ayurvedic traditions and modern lifestyle.
               </p>
             </div>
          </div>

          {/* Mission Section */}
          <div className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                   <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2 block">Our Mission</span>
                   <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Reviving the Lost Art of Purity</h2>
                   <div className="space-y-6 text-stone-600 leading-relaxed">
                     <p>
                       In a world of mass production and adulteration, the essence of food has been lost. We started Organic Mart with a simple question: <em>"Where did the real taste go?"</em>
                     </p>
                     <p>
                       We discovered that the answer lay in the past. Our ancestors knew that food wasn't just fuel; it was medicine. We traveled across rural India, identifying families who still kept the old traditions alive—farming without chemicals, caring for cows like family, and preparing food by hand.
                     </p>
                     <p>
                       Today, we bring these hidden gems to your doorstep. No machines, no shortcuts, just pure, honest food.
                     </p>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 translate-y-8">
                    <img src="https://images.unsplash.com/photo-1559523161-0fc0d8b3c6b4?q=80&w=1000&auto=format&fit=crop" className="rounded-2xl shadow-lg h-64 w-full object-cover" alt="Farming" />
                    <div className="bg-stone-100 p-6 rounded-2xl">
                      <History className="text-amber-600 mb-2" size={32}/>
                      <h4 className="font-bold text-stone-900">Ancient Recipes</h4>
                      <p className="text-xs text-stone-500 mt-1">Formulas untouched for centuries.</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-amber-100 p-6 rounded-2xl">
                       <Sprout className="text-amber-600 mb-2" size={32}/>
                       <h4 className="font-bold text-stone-900">Ethical Sourcing</h4>
                       <p className="text-xs text-stone-500 mt-1">Direct from small farmers.</p>
                    </div>
                    <img src="https://images.unsplash.com/photo-1599304609139-38b368c48a7b?q=80&w=1000&auto=format&fit=crop" className="rounded-2xl shadow-lg h-64 w-full object-cover" alt="Cows" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Process Section (Bilona) */}
          <div className="py-20 bg-stone-50">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">The Vedic Bilona Method</h2>
                 <p className="text-stone-500">
                   Unlike industrial ghee made from cream, our Ghee is made from Curd, using the method described in the Charaka Samhita.
                 </p>
               </div>

               <div className="grid md:grid-cols-5 gap-4 relative">
                 {/* Connecting Line (Desktop) */}
                 <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-amber-200 -z-10"></div>

                 {[
                   { title: "A2 Milk Collection", desc: "Fresh milk from free-grazing indigenous cows.", icon: "🥛" },
                   { title: "Boiling & Cooling", desc: "Milk is boiled in earthen pots over firewood.", icon: "🔥" },
                   { title: "Curd Formation", desc: "Converted into curd overnight naturally.", icon: "🏺" },
                   { title: "Hand Churning", desc: "Churned bi-directionally using wooden Bilona.", icon: "🪵" },
                   { title: "Butter Melting", desc: "Makhan separated and slow-heated to get Ghee.", icon: "✨" }
                 ].map((step, index) => (
                   <div key={index} className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm relative text-center hover:-translate-y-2 transition-transform duration-300">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 border-4 border-white shadow-sm relative z-10">
                        {step.icon}
                      </div>
                      <h3 className="font-bold text-stone-800 mb-2 text-sm">{step.title}</h3>
                      <p className="text-xs text-stone-500 leading-relaxed">{step.desc}</p>
                   </div>
                 ))}
               </div>
             </div>
          </div>

          {/* Values Section */}
          <div className="py-24 bg-stone-900 text-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-600 rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-amber-600 rounded-full opacity-10 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid md:grid-cols-3 gap-12 text-center">
                 <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-amber-500/50 transition-colors">
                    <Sun className="mx-auto text-amber-500 mb-6" size={40} />
                    <h3 className="text-xl font-bold mb-4 font-serif">Transparency</h3>
                    <p className="text-stone-400 text-sm leading-relaxed">
                      We believe you should know exactly what you eat. Every jar comes with details of its origin and batch making process.
                    </p>
                 </div>
                 <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-amber-500/50 transition-colors">
                    <Users className="mx-auto text-amber-500 mb-6" size={40} />
                    <h3 className="text-xl font-bold mb-4 font-serif">Community First</h3>
                    <p className="text-stone-400 text-sm leading-relaxed">
                      We support over 50+ micro-farmers in Rajasthan and Gujarat, ensuring they get fair trade prices above market rates.
                    </p>
                 </div>
                 <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-amber-500/50 transition-colors">
                    <Heart className="mx-auto text-amber-500 mb-6" size={40} />
                    <h3 className="text-xl font-bold mb-4 font-serif">Cruelty Free</h3>
                    <p className="text-stone-400 text-sm leading-relaxed">
                      Cows are never hormone-injected. Calves always get the first share of milk before we take what's left.
                    </p>
                 </div>
              </div>

              <div className="mt-16 text-center">
                 <button onClick={() => navigateTo('shop')} className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-amber-600/30">
                    Experience the Purity
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentView === 'wholesale' && (
        <div className="animate-fade-in">
          {/* Wholesale Hero */}
          <div className="relative bg-stone-800 text-white">
            <div className="absolute inset-0 bg-stone-900 opacity-60 z-0"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center z-[-1]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 flex flex-col md:flex-row items-center gap-12">
               <div className="flex-1">
                 <span className="text-amber-400 font-bold uppercase tracking-wider text-sm mb-4 block">For Retailers & Businesses</span>
                 <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">Bring the Purity of Vedic India to <span className="text-amber-400">Your Customers</span></h1>
                 <p className="text-lg text-stone-200 mb-8 max-w-xl">
                   Partner with Organic Mart for bulk sourcing, white-labeling, and corporate gifting. Get lab-certified A2 Ghee, Raw Honey, and Organic Oils at unbeatable wholesale prices.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => document.getElementById('wholesale-form').scrollIntoView({behavior: 'smooth'})}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all"
                    >
                      Request a Quote
                    </button>
                    <div className="flex items-center gap-4 text-stone-300">
                      <div className="flex -space-x-2">
                         {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-stone-600 border-2 border-stone-800"></div>)}
                      </div>
                      <span className="text-sm">Trusted by 50+ Retailers</span>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="text-center mb-16">
                  <h2 className="text-3xl font-serif font-bold text-stone-900">Why Partner With Us?</h2>
                  <p className="text-stone-500 mt-4 max-w-2xl mx-auto">We don't just supply products; we supply trust. Our transparent supply chain ensures you get the highest quality goods for your brand.</p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { icon: Tag, title: "Competitive Margins", desc: "Direct-from-farm sourcing allows us to offer you the best rates in the market." },
                    { icon: CheckCircle, title: "Lab Certified", desc: "Every batch comes with a lab report verifying purity and zero adulteration." },
                    { icon: Package, title: "Bulk & White Label", desc: "Available in 15kg tins, 200kg drums, or custom jars with your branding." },
                    { icon: Truck, title: "Reliable Logistics", desc: "Pan-India delivery network ensuring your stock arrives safe and on time." }
                  ].map((feat, idx) => (
                    <div key={idx} className="p-6 rounded-xl bg-stone-50 border border-stone-100 hover:border-amber-200 transition-colors">
                       <feat.icon className="text-amber-600 mb-4" size={32} />
                       <h3 className="font-bold text-lg text-stone-900 mb-2">{feat.title}</h3>
                       <p className="text-sm text-stone-600 leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Wholesale Catalog Preview */}
          <div className="bg-stone-50 py-20">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                   <div>
                     <h2 className="text-3xl font-serif font-bold text-stone-900">Available for Bulk</h2>
                     <p className="text-stone-500 mt-2">Our most popular categories for B2B partners.</p>
                   </div>
                   <button onClick={() => navigateTo('shop')} className="hidden sm:flex text-amber-700 font-semibold items-center gap-2 hover:underline">View Retail Catalog <ArrowRight size={16}/></button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-6">
                      <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-3xl">🧈</div>
                      <div>
                        <h3 className="font-bold text-lg">A2 Bilona Ghee</h3>
                        <p className="text-xs text-stone-500 mb-2">Available in: 1L, 5L, 15L Tins</p>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium">High Demand</span>
                      </div>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-6">
                      <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-3xl">🍯</div>
                      <div>
                        <h3 className="font-bold text-lg">Raw Honey</h3>
                        <p className="text-xs text-stone-500 mb-2">Mustard, Multiflora, Tulsi</p>
                        <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded font-medium">Seasonal</span>
                      </div>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-6">
                      <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-3xl">🌻</div>
                      <div>
                        <h3 className="font-bold text-lg">Cold Pressed Oils</h3>
                        <p className="text-xs text-stone-500 mb-2">Mustard, Sesame, Groundnut</p>
                        <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded font-medium">Bulk Drums</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Contact Form Section */}
          <div id="wholesale-form" className="py-24 bg-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-stone-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                   {/* Contact Info */}
                   <div className="md:w-1/3 bg-amber-600 p-10 text-white flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-serif font-bold mb-6">Let's Grow Together</h3>
                        <p className="text-amber-100 mb-8 leading-relaxed">
                          Fill out the form and our B2B manager will get back to you within 24 hours with a customized quote and catalog.
                        </p>
                        <div className="space-y-6">
                           <div className="flex items-start gap-4">
                              <Mail className="mt-1 opacity-80" />
                              <div>
                                <h5 className="font-bold text-sm">Email Us</h5>
                                <p className="text-sm text-amber-100">wholesale@organicmart.com</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4">
                              <Phone className="mt-1 opacity-80" />
                              <div>
                                <h5 className="font-bold text-sm">Call Us</h5>
                                <p className="text-sm text-amber-100">+91 98765 43210</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4">
                              <MapPin className="mt-1 opacity-80" />
                              <div>
                                <h5 className="font-bold text-sm">Office</h5>
                                <p className="text-sm text-amber-100">Jaipur, Rajasthan, India</p>
                              </div>
                           </div>
                        </div>
                      </div>
                      <div className="mt-12">
                         <p className="text-xs opacity-60">Operating Hours: Mon-Sat, 9AM - 6PM</p>
                      </div>
                   </div>

                   {/* Form */}
                   <div className="md:w-2/3 p-10 bg-white">
                      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Thanks for your inquiry! We will contact you soon."); }}>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div>
                               <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Your Name</label>
                               <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="John Doe" />
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Business Name</label>
                               <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Organic Store LLC" />
                            </div>
                         </div>
                         
                         <div className="grid md:grid-cols-2 gap-6">
                            <div>
                               <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Email Address</label>
                               <input type="email" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="john@example.com" />
                            </div>
                            <div>
                               <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Phone Number</label>
                               <input type="tel" className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="+91 98765 43210" />
                            </div>
                         </div>

                         <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Interested Products / Requirements</label>
                            <textarea rows={4} className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="I am interested in 50kg A2 Ghee and 100 jars of Honey for white labeling..."></textarea>
                         </div>

                         <button className="w-full bg-stone-900 text-white font-bold py-4 rounded-lg hover:bg-stone-800 transition-all shadow-lg">
                           Send Inquiry
                         </button>
                      </form>
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}


      {/* --- Footer --- */}
      <footer className="bg-stone-900 text-stone-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">O</div>
                <span className="font-serif text-xl font-bold text-white">Organic Mart</span>
             </div>
             <p className="text-sm text-stone-400 leading-relaxed">
               Reconnecting you with the Vedic roots of India. We ensure every drop of Ghee and every spoonful of Honey is pure, ethical, and healthy.
             </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => navigateTo('home')} className="hover:text-amber-500 transition-colors">Home</button></li>
              <li><button onClick={() => navigateTo('shop')} className="hover:text-amber-500 transition-colors">Shop All</button></li>
              <li><button onClick={() => navigateTo('story')} className="hover:text-amber-500 transition-colors">Our Story</button></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => navigateTo('shop', 'Ghee')} className="hover:text-amber-500 transition-colors">A2 Cow Ghee</button></li>
              <li><button onClick={() => navigateTo('shop', 'Honey')} className="hover:text-amber-500 transition-colors">Raw Honey</button></li>
              <li><button onClick={() => navigateTo('shop', 'Oils')} className="hover:text-amber-500 transition-colors">Cold Pressed Oils</button></li>
              <li><button onClick={() => navigateTo('wholesale')} className="hover:text-amber-500 transition-colors">Wholesale / B2B</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Stay Connected</h4>
            <p className="text-sm text-stone-400 mb-4">Join our newsletter for healthy recipes and exclusive offers.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-stone-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-amber-500" />
              <button className="bg-amber-600 text-white px-4 py-2 rounded-r-lg hover:bg-amber-700 text-sm font-semibold">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Organic Mart. All rights reserved.
        </div>
      </footer>

      {/* --- Cart Sidebar --- */}
      {isCartOpen && (
        <>
          <div 
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 transition-opacity" 
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300">
            
            {/* Cart Header */}
            <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h2 className="text-xl font-serif font-bold text-stone-900">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-stone-200 rounded-full text-stone-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                  <ShoppingBag size={48} className="opacity-20" />
                  <p>Your cart is empty.</p>
                  <button onClick={() => { setIsCartOpen(false); navigateTo('shop'); }} className="text-amber-600 font-semibold text-sm hover:underline">Start Shopping</button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className={`w-20 h-20 ${item.color} rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}>
                        {item.category === 'Ghee' ? '🧈' : item.category === 'Honey' ? '🍯' : '🥫'}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-stone-800 line-clamp-1">{item.name}</h4>
                        <span className="text-xs text-stone-500">{item.category}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center border border-stone-200 rounded-lg">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 px-2 hover:bg-stone-100 text-stone-500"><Minus size={14}/></button>
                          <span className="text-xs font-semibold w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 px-2 hover:bg-stone-100 text-stone-500"><Plus size={14}/></button>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="font-bold text-stone-900">₹{item.price * item.quantity}</span>
                            <button onClick={() => removeFromCart(item.id)} className="text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-stone-100 bg-stone-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="text-xl font-bold text-stone-900">₹{cartTotal}</span>
                </div>
                <p className="text-xs text-stone-500 mb-4 text-center">Shipping & taxes calculated at checkout.</p>
                <button className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-lg hover:shadow-amber-600/30">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}