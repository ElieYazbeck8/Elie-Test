
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Icons, BRANDS, CATEGORIES } from './constants';
import { Product, CartItem, SortOption, FilterState } from './types';
import { productsData } from './data/products';
import { getShoppingAdvice } from './services/gemini';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- Sub-Components ---

const PriceChart = ({ history }: { history: { date: string; price: number }[] }) => (
  <div className="h-48 w-full bg-neutral-900/50 rounded-xl p-4 border border-neutral-800">
    <h4 className="text-xs font-bold text-neutral-500 mb-2 uppercase tracking-widest">Market Value Trend</h4>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={history}>
        <XAxis dataKey="date" hide />
        <YAxis hide domain={['auto', 'auto']} />
        <Tooltip 
          contentStyle={{ backgroundColor: '#171717', border: '1px solid #333', borderRadius: '8px' }}
          itemStyle={{ color: '#fff' }}
        />
        <Line type="monotone" dataKey="price" stroke="#ef4444" strokeWidth={2} dot={{ r: 4, fill: '#ef4444' }} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const Header = ({ cartCount, onOpenCart, onOpenAI }: { cartCount: number, onOpenCart: () => void, onOpenAI: () => void }) => (
  <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-black text-xl rounded-lg">S</div>
      <h1 className="text-xl font-black tracking-tighter uppercase italic">SoleReserve</h1>
    </div>
    <div className="flex items-center gap-6">
      <button onClick={onOpenAI} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-bold hover:opacity-90 transition-all">
        <Icons.AI size={16} />
        <span>Ask AI Assistant</span>
      </button>
      <button onClick={onOpenCart} className="relative p-2 hover:bg-neutral-800 rounded-full transition-colors">
        <Icons.Cart size={22} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-black">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

const AISidebar = ({ isOpen, onClose, products }: { isOpen: boolean, onClose: () => void, products: Product[] }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const advice = await getShoppingAdvice(query, products);
    setResponse(advice || "");
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-neutral-950 border-l border-neutral-800 h-full p-8 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600/20 rounded-lg">
              <Icons.AI className="text-purple-500" />
            </div>
            <h2 className="text-2xl font-bold italic">AI Consultant</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-neutral-900 rounded-full"><Icons.Close /></button>
        </div>

        <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2">
          {response ? (
            <div className="bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800 leading-relaxed text-neutral-300">
              {response}
            </div>
          ) : (
            <div className="text-neutral-500 italic text-center py-20">
              "Tell me what you're looking for... I can help you find the perfect pair based on your style or budget."
            </div>
          )}
          {loading && <div className="animate-pulse bg-neutral-900 h-24 rounded-2xl" />}
        </div>

        <form onSubmit={handleAsk} className="relative">
          <input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, compare, or ask for advice..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-purple-600 outline-none transition-all"
          />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-500 hover:text-purple-400">
            <Icons.ChevronRight />
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [products] = useState<Product[]>(productsData);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('trending');
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    categories: [],
    priceRange: [0, 2000]
  });

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = filters.brands.length === 0 || filters.brands.includes(p.brand);
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(p.category);
      const matchesPrice = p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
      return matchesSearch && matchesBrand && matchesCategory && matchesPrice;
    });

    switch (sortOption) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()); break;
      case 'trending': result.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0)); break;
    }

    return result;
  }, [products, searchTerm, filters, sortOption]);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {!selectedProduct ? (
          <div className="flex flex-col md:flex-row gap-10">
            {/* Filters Sidebar */}
            <aside className="w-full md:w-64 space-y-8 shrink-0">
              <div className="relative">
                <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                <input 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search kicks..." 
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                />
              </div>

              <div>
                <h3 className="text-xs font-bold text-neutral-500 mb-4 uppercase tracking-widest">Brand</h3>
                <div className="space-y-2">
                  {BRANDS.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={filters.brands.includes(brand)}
                        onChange={(e) => {
                          const newBrands = e.target.checked 
                            ? [...filters.brands, brand] 
                            : filters.brands.filter(b => b !== brand);
                          setFilters({...filters, brands: newBrands});
                        }}
                        className="w-5 h-5 rounded bg-neutral-800 border-neutral-700 text-red-600 focus:ring-red-600"
                      />
                      <span className="text-neutral-300 group-hover:text-white transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-neutral-500 mb-4 uppercase tracking-widest">Sort By</h3>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-red-600 outline-none appearance-none"
                >
                  <option value="trending">Trending Now</option>
                  <option value="newest">Latest Drop</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </aside>

            {/* Product Grid */}
            <section className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(p => (
                  <div 
                    key={p.id} 
                    className="group bg-neutral-900/40 rounded-3xl overflow-hidden border border-neutral-800 hover:border-neutral-600 transition-all duration-500"
                  >
                    <div className="relative aspect-square overflow-hidden bg-neutral-800">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      {p.trending && (
                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-tighter">
                          <Icons.Trending size={10} /> Hot Item
                        </div>
                      )}
                      <button 
                        onClick={() => setSelectedProduct(p)}
                        className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
                      >
                        <Icons.ArrowUp size={20} />
                      </button>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1">{p.brand}</p>
                      <h3 className="font-bold text-lg leading-tight mb-3 group-hover:text-red-500 transition-colors line-clamp-2">{p.name}</h3>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-neutral-500 text-xs line-through">${p.originalPrice}</p>
                          <p className="text-xl font-black">${p.price}</p>
                        </div>
                        <div className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">
                          Only {p.stock} Left
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* Product Detail View */
          <div className="animate-in fade-in duration-500">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="mb-8 flex items-center gap-2 text-neutral-500 hover:text-white transition-colors font-bold uppercase text-xs tracking-widest"
            >
              <Icons.ChevronRight className="rotate-180" size={16} /> Back to Catalog
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Gallery Section */}
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {selectedProduct.gallery.map((img, i) => (
                    <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-500 transition-colors cursor-pointer">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Section */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-neutral-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{selectedProduct.category}</span>
                    <span className="text-neutral-500 text-xs">Released: {selectedProduct.releaseDate}</span>
                  </div>
                  <h2 className="text-5xl font-black italic mb-2 tracking-tighter uppercase">{selectedProduct.name}</h2>
                  <p className="text-neutral-400 text-lg max-w-lg leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="flex items-center gap-10">
                  <div>
                    <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1">Current Value</p>
                    <p className="text-5xl font-black text-red-500">${selectedProduct.price}</p>
                  </div>
                  <PriceChart history={selectedProduct.history} />
                </div>

                <div>
                  <h3 className="text-xs font-bold text-neutral-500 mb-4 uppercase tracking-widest">Select Size (US Men)</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProduct.sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => addToCart(selectedProduct, size)}
                        className="w-14 h-14 border border-neutral-800 rounded-xl flex items-center justify-center font-bold hover:bg-white hover:text-black transition-all"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-green-500/10 border border-green-500/20 p-4 rounded-2xl text-green-500 text-sm">
                  <Icons.Check />
                  <span>Authenticated and verified by our sneaker experts.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-neutral-950 border-l border-neutral-800 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-8 border-b border-neutral-900 flex items-center justify-between">
              <h2 className="text-2xl font-black italic uppercase">Your Vault</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-neutral-900 rounded-full"><Icons.Close /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-neutral-500">Your vault is empty. Cop something fire!</div>
              ) : (
                cart.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-900 shrink-0">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                      <div className="flex justify-between text-xs text-neutral-500 mb-2">
                        <span>Size: {item.selectedSize}</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-black">${item.price}</span>
                        <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-neutral-500 hover:text-red-500 underline text-[10px] uppercase font-bold tracking-widest">Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-neutral-900/50 border-t border-neutral-800 space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-neutral-500 text-sm">Total Value</span>
                  <span className="text-3xl font-black italic tracking-tighter">${cartTotal}</span>
                </div>
                <button 
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase italic tracking-tighter hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
                >
                  Confirm Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setIsCheckingOut(false)} />
          <div className="relative w-full max-w-lg bg-neutral-950 border border-neutral-800 rounded-[40px] p-12 text-center animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-green-500 text-black rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
              <Icons.Check size={48} strokeWidth={3} />
            </div>
            <h2 className="text-4xl font-black italic uppercase mb-4">Secured the Bag</h2>
            <p className="text-neutral-400 mb-8 max-w-sm mx-auto">Your order for ${cartTotal} has been processed. We're verifying your kicks and will ship them out within 24 hours.</p>
            <button 
              onClick={() => {
                setCart([]);
                setIsCheckingOut(false);
                setIsCartOpen(false);
                setSelectedProduct(null);
              }}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-4 rounded-2xl font-bold transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* AI Sidebar */}
      <AISidebar 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
        products={products}
      />

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-20 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-black rounded-lg">S</div>
              <h2 className="text-xl font-black italic uppercase tracking-tighter">SoleReserve</h2>
            </div>
            <p className="text-neutral-500 max-w-sm">The world's premier marketplace for authentic limited edition footwear. Cop with confidence, sell with ease.</p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Service</h4>
            <ul className="space-y-4 text-neutral-500 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Authentication</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shipping Info</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Connect</h4>
            <ul className="space-y-4 text-neutral-500 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
              <li className="hover:text-white cursor-pointer transition-colors">Twitter</li>
              <li className="hover:text-white cursor-pointer transition-colors">Discord</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 text-[10px] uppercase font-bold tracking-widest">
          <span>&copy; 2024 SoleReserve Global. All Rights Reserved.</span>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
