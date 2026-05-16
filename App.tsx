
import React, { useState, useEffect } from 'react';
import { User, Product, CartItem, Order, Role, Category } from './types';
import { ALL_PRODUCTS } from './constants.tsx';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import ProductDetail from './pages/ProductDetail';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>(ALL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('vintage_user');
    const savedCart = localStorage.getItem('vintage_cart');
    const savedOrders = localStorage.getItem('vintage_orders');
    const savedProducts = localStorage.getItem('vintage_products');

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  useEffect(() => {
    localStorage.setItem('vintage_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('vintage_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const navigateToProduct = (id: string) => {
    setSelectedProductId(id);
    setActivePage('product-detail');
    window.scrollTo(0, 0);
  };

  const handleShopNavigation = (cat?: Category) => {
    if (cat) setSelectedCategory(cat);
    setActivePage('shop');
    window.scrollTo(0, 0);
  };

  const handleCheckout = (shippingAddress: string) => {
    if (!currentUser) return;
    const newOrder: Order = {
      id: `ord_${Math.random().toString(36).substr(2, 9)}`,
      userId: currentUser.id,
      items: [...cart],
      totalAmount: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      shippingAddress,
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setActivePage('profile');
  };

  const handleAINavigation = (page: string, category?: Category, productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    if (category) {
      setSelectedCategory(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home onShopNow={handleShopNavigation} onProductClick={navigateToProduct} />;
      case 'shop': return (
        <Shop 
          onAddToCart={addToCart} 
          onProductClick={navigateToProduct} 
          products={products} 
          initialCategory={selectedCategory}
          searchQuery={searchQuery}
        />
      );
      case 'cart': return <Cart cart={cart} onUpdateQty={updateQuantity} onRemove={removeFromCart} onCheckout={() => setActivePage('checkout')} />;
      case 'checkout': return <Checkout cart={cart} onComplete={handleCheckout} />;
      case 'profile': return <Profile user={currentUser} orders={orders} onLogout={() => { setCurrentUser(null); localStorage.removeItem('vintage_user'); setActivePage('home'); }} />;
      case 'admin': return <AdminDashboard products={products} orders={orders} setProducts={(p) => { setProducts(p); localStorage.setItem('vintage_products', JSON.stringify(p)); }} />;
      case 'login': return <Login onLogin={(user) => { setCurrentUser(user); localStorage.setItem('vintage_user', JSON.stringify(user)); setActivePage('home'); }} />;
      case 'product-detail': 
        const product = products.find(p => p.id === selectedProductId);
        return product ? <ProductDetail product={product} onAddToCart={addToCart} /> : <Home onShopNow={handleShopNavigation} onProductClick={navigateToProduct} />;
      default: return <Home onShopNow={handleShopNavigation} onProductClick={navigateToProduct} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        user={currentUser}
        onCategorySelect={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className="flex-grow pt-32 lg:pt-36">
        {renderPage()}
      </main>
      <Footer />
      <AIAssistant products={products} onNavigate={handleAINavigation} />
    </div>
  );
};

export default App;
