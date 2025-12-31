import { useState, useEffect } from 'react'
import './App.css'
import assets from "./assets";
import {
  Menu,
  X,
  Sun,
  Moon,
  Mail,
  Phone,
  MapPin,
  Star,
  Globe2,
  Award,
  Shield,
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  Package,
  Beaker
} from 'lucide-react' 


function App() {
  
  const [currentPage, setCurrentPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Gala Apple",
      origin: "India",
      category: "Fruits",
      //price: "$2.50/kg",
      rating: 4.5,
      image: "data:image/svg+xml,%3Csvg xmlns='/assets/apple.png' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='apple1'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b6b'/%3E%3Cstop offset='100%25' style='stop-color:%23c92a2a'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23apple1)'/%3E%3Cellipse cx='100' cy='50' rx='4' ry='15' fill='%238b4513'/%3E%3C/svg%3E",
      description: "Fresh, crisp Gala apples with sweet flavor"
    },
    {
      id: 2,
      name: "Pink Lady Apple",
      origin: "Australia",
      category: "Fruits",
      //price: "$3.20/kg",
      rating: 4.8,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='apple2'%3E%3Cstop offset='0%25' style='stop-color:%23ffc9c9'/%3E%3Cstop offset='100%25' style='stop-color:%23ff6b9d'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23apple2)'/%3E%3Cellipse cx='100' cy='50' rx='4' ry='15' fill='%238b4513'/%3E%3C/svg%3E",
      description: "Premium quality Pink Lady apples, perfectly sweet-tart"
    },
    {
      id: 3,
      name: "Red Delicious Apple",
      origin: "USA",
      category: "Fruits",
      //price: "$2.80/kg",
      rating: 4.6,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='apple3'%3E%3Cstop offset='0%25' style='stop-color:%23e03131'/%3E%3Cstop offset='100%25' style='stop-color:%23a61e1e'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23apple3)'/%3E%3Cellipse cx='100' cy='50' rx='4' ry='15' fill='%238b4513'/%3E%3C/svg%3E",
      description: "Classic Red Delicious apples with deep red color"
    },
	{ 
	  id: 4, 
	  name: "Eversweet Pomegranate", 
	  origin: "USA", 
	  category: "Fruits", 
	  //price: 5.00, 
	  unit: "per piece",
	  rating: 4.7, 
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='pom3'%3E%3Cstop offset='0%25' style='stop-color:%23e74c3c'/%3E%3Cstop offset='100%25' style='stop-color:%23b03a2e'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23pom3)'/%3E%3Cpath d='M90 40 L100 25 L110 40 Z' fill='%23b03a2e'/%3E%3C/svg%3E", 
	  description: "Virtually seedless and exceptionally sweet with non-staining clear juice." 
	},
	{ 
	  id: 5, 
	  name: "Bhagwa Pomegranate", 
	  origin: "India", 
	  category: "Fruits", 
	  //price: 4.20, 
	  unit: "kg",
	  rating: 4.9, 
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='pom2'%3E%3Cstop offset='0%25' style='stop-color:%23ff4d4d'/%3E%3Cstop offset='100%25' style='stop-color:%23c0392b'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23pom2)'/%3E%3Cpath d='M90 40 L100 25 L110 40 Z' fill='%23c0392b'/%3E%3C/svg%3E", 
	  description: "High-quality heavy fruit with soft arils and a very sweet profile." 
	},
	{ 
	  id: 6, 
	  name: "Wonderful Pomegranate", 
	  origin: "USA", 
	  category: "Fruits", 
	 // price: 3.50, 
	  unit: "per piece",
	  rating: 4.8, 
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='pom1'%3E%3Cstop offset='0%25' style='stop-color:%23c0392b'/%3E%3Cstop offset='100%25' style='stop-color:%238e1e1e'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='110' r='70' fill='url(%23pom1)'/%3E%3Cpath d='M90 40 L100 25 L110 40 Z' fill='%238e1e1e'/%3E%3C/svg%3E", 
	  description: "The industry standard; known for its deep purple-red juice and sharp flavor." 
	},
    {
      id: 7,
      name: "Organic Rice",
      origin: "India",
      category: "Grains",
      //price: "$4.50/kg",
      rating: 4.9,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect x='50' y='60' width='100' height='80' rx='10' fill='%23f8f9fa' stroke='%23ddd' stroke-width='2'/%3E%3Ctext x='100' y='105' text-anchor='middle' fill='%23666' font-size='16' font-family='Arial'%3ERICE%3C/text%3E%3C/svg%3E",
      description: "Premium aged Organic rice with aromatic fragrance"
    },
	{
	  id: 8,
	  name: "Jasmine Rice",
	  origin: "Thailand",
	  category: "Grains",
	  //price: "$3.80/kg",
	  rating: 4.7,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect x='50' y='60' width='100' height='80' rx='10' fill='%23fdfdfd' stroke='%2327ae60' stroke-width='2'/%3E%3Ctext x='100' y='105' text-anchor='middle' fill='%2327ae60' font-size='14' font-family='Arial' font-weight='bold'%3EJASMINE%3C/text%3E%3C/svg%3E",
	  description: "Fragrant long-grain rice with a slightly sticky texture when cooked."
	},
	{
	  id: 9,
	  name: "Arborio Rice",
	  origin: "Italy",
	  category: "Grains",
	  //price: "$6.50/kg",
	  rating: 4.8,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect x='50' y='60' width='100' height='80' rx='10' fill='%23f4f4f4' stroke='%232980b9' stroke-width='2'/%3E%3Ctext x='100' y='105' text-anchor='middle' fill='%232980b9' font-size='14' font-family='Arial' font-weight='bold'%3EARBORIO%3C/text%3E%3C/svg%3E",
	  description: "Plump, Italian short-grain rice that releases starch to create creamy sauces."
	},
    {
      id: 10,
      name: "Red Chili Powder",
      origin: "India",
      category: "Spices",
      //price: "$6.00/kg",
      rating: 4.7,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M100 40 L120 100 L100 160 L80 100 Z' fill='%23ff0000'/%3E%3Cpath d='M110 50 L125 95 L110 140' fill='%23cc0000'/%3E%3C/svg%3E",
      description: "Pure red chili powder with authentic spicy flavor"
    },
    {
      id: 11,
      name: "Turmeric Powder",
      origin: "India",
      category: "Spices",
      //price: "$5.50/kg",
      rating: 4.8,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='60' fill='%23ffd700'/%3E%3Cpath d='M70 100 Q100 70 130 100 Q100 130 70 100' fill='%23ffed4e'/%3E%3C/svg%3E",
      description: "High-quality turmeric powder with vibrant color"
    },
	{
	  id: 12,
	  name: "Cumin Powder",
	  origin: "India",
	  category: "Spices",
	  //price: "$7.20/kg",
	  rating: 4.6,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cellipse cx='100' cy='100' rx='70' ry='50' fill='%23c2b280'/%3E%3Cpath d='M60 100 Q100 80 140 100 Q100 120 60 100' fill='%23968966' opacity='0.6'/%3E%3Cpath d='M80 90 L120 110 M80 110 L120 90' stroke='%237a6e4d' stroke-width='2' opacity='0.4'/%3E%3C/svg%3E",
	  description: "Freshly ground cumin seeds with a warm, nutty and earthy flavor profile"
	},
    {
      id: 13,
      name: "Green Cardamom",
      origin: "India",
      category: "Spices",
      //price: "$28.00/kg",
      rating: 4.9,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cellipse cx='100' cy='100' rx='25' ry='40' fill='%2366bb6a'/%3E%3Cpath d='M90 80 L110 80 L105 120 L95 120 Z' fill='%234a9e4f'/%3E%3C/svg%3E",
      description: "Premium green cardamom with intense aroma"
    },
    {
      id: 14,
      name: "Black Pepper",
      origin: "India",
      category: "Spices",
      //price: "$12.00/kg",
      rating: 4.7,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='40' fill='%23333'/%3E%3Ccircle cx='90' cy='90' r='10' fill='%23555'/%3E%3C/svg%3E",
      description: "Bold black peppercorns with strong flavor"
    },
	{
	  id: 15,
	  name: "Cinnamon Sticks",
	  origin: "Sri Lanka",
	  category: "Spices",
	  //price: "$18.50/kg",
	  rating: 4.8,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect x='70' y='40' width='25' height='120' rx='5' fill='%238b4513'/%3E%3Crect x='105' y='40' width='25' height='120' rx='5' fill='%23a0522d'/%3E%3Cpath d='M70 45 Q82 35 95 45 M105 45 Q117 35 130 45' stroke='%235d2e0a' fill='none' stroke-width='2'/%3E%3C/svg%3E",
	  description: "Authentic rolled cinnamon quills with a sweet and woody aroma"
	},
	{
	  id: 16,
	  name: "Sulfuric Acid",
	  origin: "Germany",
	  category: "Chemicals",
	  //price: "$1.20/L",
	  rating: 4.5,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M60 160 L140 160 L110 60 L90 60 Z' fill='%23f1c40f' opacity='0.8'/%3E%3Cpath d='M100 80 V140 M80 110 H120' stroke='%23d35400' stroke-width='4'/%3E%3Crect x='85' y='40' width='30' height='20' fill='%23333'/%3E%3C/svg%3E",
	  description: "Industrial grade $H_{2}SO_{4}$ for laboratory and manufacturing use."
	},
	{
	  id: 17,
	  name: "Sodium Hydroxide",
	  origin: "China",
	  category: "Chemicals",
	  //price: "$0.85/kg",
	  rating: 4.6,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect x='60' y='50' width='80' height='110' rx='5' fill='%23ecf0f1' stroke='%23bdc3c7' stroke-width='2'/%3E%3Ccircle cx='100' cy='105' r='30' fill='%233498db' opacity='0.2'/%3E%3Ctext x='100' y='110' text-anchor='middle' fill='%232980b9' font-size='18' font-weight='bold'%3ENaOH%3C/text%3E%3C/svg%3E",
	  description: "High-purity white crystalline pellets for industrial applications."
	},
	{
	  id: 18,
	  name: "Ethanol",
	  origin: "Brazil",
	  category: "Chemicals",
	  //price: "$2.10/L",
	  rating: 4.8,
	  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M70 160 Q100 170 130 160 L140 70 L60 70 Z' fill='%239b59b6' opacity='0.6'/%3E%3Ccircle cx='90' cy='100' r='5' fill='white' opacity='0.5'/%3E%3Ccircle cx='115' cy='120' r='8' fill='white' opacity='0.3'/%3E%3Crect x='75' y='40' width='50' height='30' fill='%23555'/%3E%3C/svg%3E",
	  description: "95% concentration laboratory-grade ethanol solvent."
	}
  ];

  const stats = [
    { number: "100+", label: "Global Connections", icon: Users },
    { number: "20+", label: "Countries connection", icon: Globe2 },
    { number: "20+", label: "Industry Experience", icon: Award },
    { number: "99%", label: "Success Rate", icon: TrendingUp }
  ];

  const theme = {
    bg: isDarkMode ? 'bg-slate-900' : 'bg-gray-50',
    text: isDarkMode ? 'text-white' : 'text-gray-900',
    cardBg: isDarkMode ? 'bg-slate-800' : 'bg-white',
    cardBorder: isDarkMode ? 'border-slate-700' : 'border-gray-200',
    headerBg: isDarkMode ? 'bg-slate-900/95' : 'bg-white/95',
    accentGradient: 'from-amber-500 to-orange-600',
    secondaryBg: isDarkMode ? 'bg-slate-800/50' : 'bg-gray-100'
  };

  const HomePage = () => (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-orange-600/20"></div>
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Narayan Jibhau
              </h1>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">Export Import</h2>
              <p className="text-xl mb-8 opacity-80">
                Delivering Excellence in Global Trade
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
                >
                  Browse Products
                </button>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="border-2 border-amber-500 px-8 py-4 rounded-full font-semibold hover:bg-amber-500/10 transition"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <img 
                src={assets.bg} 
                alt="Narayan Jibhau Logo" 
                className="w-full max-w-md drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={`py-12 px-4 ${theme.secondaryBg}`}>
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${theme.cardBg} p-6 rounded-xl text-center transform hover:scale-105 transition shadow-lg`}>
              <stat.icon className="w-12 h-12 mx-auto mb-3 text-amber-500" />
              <div className="text-3xl font-bold text-amber-500 mb-2">{stat.number}</div>
              <div className="text-sm opacity-70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">What We Offer</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "🍒", title: "Fruits", desc: "Premium quality Fruits" },
              { icon: "🌶", title: "Spices", desc: "Authentic Indian spices" },
              { icon: "🍚", title: "Food Grains", desc: "Top-grade cereals & pulses" },
              { icon: Beaker, title: "Basic Chemicals", desc: "Food & Industrial Basic Chemicals" }
            ].map((item, idx) => (
              <div key={idx} className={`${theme.cardBg} p-6 rounded-xl text-center hover:shadow-xl transition`}>
                {typeof item.icon === "string" ? (
                  <div className="text-5xl mb-4">{item.icon}</div>
                ) : (
                  <item.icon className="w-14 h-14 mx-auto mb-4 text-amber-500" />
                )}
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="opacity-70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`py-20 px-4 ${theme.secondaryBg}`}>
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Quality Assurance</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: CheckCircle, text: "Strict quality control" },
              { icon: Shield, text: "International export standards" },
              { icon: Package, text: "Hygienic packaging" },
              { icon: Clock, text: "Reliable logistics" }
            ].map((item, idx) => (
              <div key={idx} className={`${theme.cardBg} p-6 rounded-xl flex items-center gap-4 shadow-lg`}>
                <item.icon className="w-10 h-10 text-amber-500 flex-shrink-0" />
                <span className="font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const ProductsPage = () => (
    <div className="pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12">Our Products</h1>
        
        <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div 
              key={product.id} 
              className={`${theme.cardBg} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer transform hover:scale-105 border ${theme.cardBorder}`}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="aspect-square bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center p-8">
                <div className="w-full h-full" dangerouslySetInnerHTML={{__html: product.image}} />
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{product.name}</h3>
                  {/*<span className="text-amber-500 font-bold">{product.price}</span>*/}
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span className="text-sm opacity-70">{product.origin}</span>
                </div>
                
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="text-sm ml-2 opacity-70">({product.rating})</span>
                </div>
                
                <p className="text-sm opacity-70 mb-4">{product.description}</p>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentPage('contact');
                  }}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 py-2 rounded-lg font-semibold hover:shadow-lg transition"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProduct(null)}>
          <div className={`${theme.cardBg} rounded-2xl max-w-4xl w-full p-8`} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold">{selectedProduct.name}</h2>
              <button onClick={() => setSelectedProduct(null)} className="text-4xl">&times;</button>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-700 dark:to-slate-800 rounded-xl flex items-center justify-center p-12">
                <div className="w-full h-full" dangerouslySetInnerHTML={{__html: selectedProduct.image}} />
              </div>
              <div>
                <div className="space-y-4">
                  <div>
                    <span className="text-amber-500 text-3xl font-bold">{selectedProduct.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <span>Origin: <strong>{selectedProduct.origin}</strong></span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(selectedProduct.rating) ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                    ))}
                    <span className="ml-2">({selectedProduct.rating})</span>
                  </div>
                  <p className="text-lg">{selectedProduct.description}</p>
                  <div className={`${theme.secondaryBg} p-4 rounded-lg`}>
                    <h4 className="font-bold mb-2">Category</h4>
                    <p className="opacity-70">{selectedProduct.category}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedProduct(null);
                      setCurrentPage('contact');
                    }}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 py-3 rounded-lg font-semibold hover:shadow-lg transition"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const AboutPage = () => (
    <div className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold text-center mb-12">About Us</h1>
        
        <div className={`${theme.cardBg} rounded-2xl p-8 md:p-12 mb-12 shadow-xl`}>
          <h2 className="text-3xl font-bold mb-6 text-amber-500">Who We Are</h2>
          <p className="text-lg mb-6 leading-relaxed">
            Narayan Jibhau Export Import is an emerging Indian export-import company focused on supplying high-quality basic chemical and food products to international markets. As a growing business, we are committed to building a strong global presence through honest trade practices, quality sourcing, and reliable service.
          </p>
          <p className="text-lg mb-6 leading-relaxed">
            Our business activities cover agricultural products, spices, food grains, and customized export solutions based on customer requirements. While we are new to the international trade industry, our approach is driven by transparency, careful product selection, and a long-term vision of creating trusted partnerships with buyers and suppliers worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className={`${theme.cardBg} rounded-2xl p-8 shadow-xl`}>
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4 text-amber-500">Our Vision</h3>
            <p className="text-lg leading-relaxed">
              To become a globally recognized trading brand, known for our commitment to quality, integrity, and customer satisfaction in the international trade industry.
            </p>
          </div>

          <div className={`${theme.cardBg} rounded-2xl p-8 shadow-xl`}>
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-4 text-amber-500">Our Mission</h3>
            <p className="text-lg leading-relaxed">
              Delivering excellence through ethical trade practices, quality assurance, and building sustainable partnerships that benefit all stakeholders in the supply chain.
            </p>
          </div>
        </div>

        <div className={`${theme.cardBg} rounded-2xl p-8 md:p-12 shadow-xl`}>
          <h3 className="text-3xl font-bold mb-8 text-center text-amber-500">Our Certifications</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {['APEDA license', 'Global Network', 'Customs Expert', 'Insured Shipping', 'Quality Assured', 'FSSAI Approved'].map((badge, idx) => (
              <span key={idx} className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Office Info */}
        <div className={`${theme.cardBg} rounded-2xl p-8 md:p-12 mt-12 shadow-xl`}>
          <h3 className="text-3xl font-bold mb-8 text-center text-amber-500">Office in India</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <MapPin className="w-12 h-12 text-amber-500 mb-4" />
              <h4 className="font-bold text-lg mb-2">Location</h4>
              <p className="opacity-70">Boisar, Mumbai</p>
              <p className="opacity-70">Maharashtra, India</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Phone className="w-12 h-12 text-amber-500 mb-4" />
              <h4 className="font-bold text-lg mb-2">Phone</h4>
              <a href="tel:+919834410590" className="text-amber-500 hover:underline">
                +91 98344 10590
              </a>
            </div>
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 text-amber-500 mb-4" />
              <h4 className="font-bold text-lg mb-2">Email</h4>
              <a href="mailto:narayanjenterprise@gmail.com" className="text-amber-500 hover:underline break-all">
                narayanjenterprise@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold text-center mb-12">Get In Touch</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className={`${theme.cardBg} p-6 rounded-xl shadow-lg`}>
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl mb-2">Location</h3>
                  <p className="opacity-70 text-lg">Boisar, Mumbai</p>
                  <p className="opacity-70 text-lg">Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className={`${theme.cardBg} p-6 rounded-xl shadow-lg`}>
              <div className="flex items-start gap-4">
                <Phone className="w-8 h-8 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl mb-2">Phone</h3>
                  <a href="tel:+919834410590" className="text-amber-500 hover:underline text-lg">
                    +91 98344 10590
                  </a>
                </div>
              </div>
            </div>

            <div className={`${theme.cardBg} p-6 rounded-xl shadow-lg`}>
              <div className="flex items-start gap-4">
                <Mail className="w-8 h-8 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl mb-2">Email</h3>
                  <a href="mailto:narayanjenterprise@gmail.com" className="text-amber-500 hover:underline text-lg break-all">
                    narayanjenterprise@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className={`${theme.cardBg} p-6 rounded-xl shadow-lg`}>
              <h3 className="font-bold text-xl mb-4">Business Hours</h3>
              <div className="space-y-2 opacity-70">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 2:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div className={`${theme.cardBg} p-8 rounded-xl shadow-xl`}>
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name *" 
                className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} border ${theme.cardBorder} rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition`}
              />
              <input 
                type="email" 
                placeholder="Your Email *" 
                className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} border ${theme.cardBorder} rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition`}
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} border ${theme.cardBorder} rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition`}
              />
              <input 
                type="text" 
                placeholder="Subject" 
                className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} border ${theme.cardBorder} rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition`}
              />
              <textarea 
                placeholder="Your Message *" 
                rows={5}
                className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} border ${theme.cardBorder} rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition`}
              ></textarea>
              <button 
                onClick={() => alert('Thank you for your message! We will contact you soon.')}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 py-4 rounded-lg font-semibold text-white hover:shadow-lg transition transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-300`}>
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? `${theme.headerBg} backdrop-blur-lg shadow-lg` : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <img 
                src={assets.logo} 
                alt="Logo" 
                className="w-12 h-12"
              />
              <div>
                <h1 className="text-xl font-bold">Narayan Jibhau</h1>
                <p className="text-xs text-amber-500">Export Import</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => setCurrentPage('home')} className={`hover:text-amber-500 transition ${currentPage === 'home' ? 'text-amber-500 font-semibold' : ''}`}>Home</button>
              <button onClick={() => setCurrentPage('products')} className={`hover:text-amber-500 transition ${currentPage === 'products' ? 'text-amber-500 font-semibold' : ''}`}>Products</button>
              <button onClick={() => setCurrentPage('about')} className={`hover:text-amber-500 transition ${currentPage === 'about' ? 'text-amber-500 font-semibold' : ''}`}>About</button>
              <button onClick={() => setCurrentPage('contact')} className={`hover:text-amber-500 transition ${currentPage === 'contact' ? 'text-amber-500 font-semibold' : ''}`}>Contact</button>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-amber-500/20 transition"
              >
                {isDarkMode ? <Sun className="w-6 h-6 text-amber-500" /> : <Moon className="w-6 h-6 text-amber-600" />}
              </button>
            </nav>

            <div className="flex items-center gap-3 md:hidden">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-amber-500/20 transition"
              >
                {isDarkMode ? <Sun className="w-6 h-6 text-amber-500" /> : <Moon className="w-6 h-6 text-amber-600" />}
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="md:hidden mt-4 space-y-4 pb-4">
              <button onClick={() => { setCurrentPage('home'); setMenuOpen(false); }} className="block w-full text-left hover:text-amber-500 transition py-2">Home</button>
              <button onClick={() => { setCurrentPage('products'); setMenuOpen(false); }} className="block w-full text-left hover:text-amber-500 transition py-2">Products</button>
              <button onClick={() => { setCurrentPage('about'); setMenuOpen(false); }} className="block w-full text-left hover:text-amber-500 transition py-2">About</button>
              <button onClick={() => { setCurrentPage('contact'); setMenuOpen(false); }} className="block w-full text-left hover:text-amber-500 transition py-2">Contact</button>
            </nav>
          )}
        </div>
      </header>

      {/* Page Content */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}

      {/* Footer */}
      <footer className={`${isDarkMode ? 'bg-slate-950' : 'bg-gray-800 text-white'} py-12 px-4`}>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-amber-500">Narayan Jibhau</h3>
              <p className="opacity-70">Your honest partner in global Export Import</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => setCurrentPage('home')} className="block hover:text-amber-500 transition">Home</button>
                <button onClick={() => setCurrentPage('products')} className="block hover:text-amber-500 transition">Products</button>
                <button onClick={() => setCurrentPage('about')} className="block hover:text-amber-500 transition">About Us</button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <div className="space-y-2 opacity-70">
                <p>Fruits</p>
                <p>Spices</p>
                <p>Food Grains</p>
                <p>Basic Chemical</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 opacity-70">
                <p>Boisar, Mumbai, Maharashtra, India.</p>
                <p>+91 98344 10590</p>
                <p className="break-all">narayanjenterprise@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center opacity-70">
            <p>© 2025 Narayan Jibhau Export Import. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
