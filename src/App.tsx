import { motion } from "motion/react";
import { Utensils, GlassWater, Music, MapPin, Calendar, Instagram, Phone, Clock, ChevronRight, Star, Users, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  isVeg?: boolean;
}

// --- Mock Data ---
const FOOD_MENU: MenuItem[] = [
  { name: "Crispy Lotus Stem", description: "Honey-chili glazed lotus roots with toasted sesame.", price: "₹345", category: "Starters", isVeg: true },
  { name: "Peri-Peri Chicken Wings", description: "Flame-grilled wings tossed in our signature spicy rub.", price: "₹425", category: "Starters", isVeg: false },
  { name: "Truffle Mushroom Risotto", description: "Creamy arborio rice with wild mushrooms and truffle oil.", price: "₹595", category: "Main Course", isVeg: true },
  { name: "Braised Lamb Shanks", description: "Slow-cooked for 8 hours in a red wine reduction.", price: "₹845", category: "Main Course", isVeg: false },
  { name: "Assamese Fusion Platter", description: "Local flavors with a modern rooftop twist.", price: "₹675", category: "Snacks", isVeg: true },
  { name: "Belgian Chocolate Fondant", description: "Warm lava cake served with vanilla bean gelato.", price: "₹325", category: "Desserts", isVeg: true },
];

const DRINKS_MENU: MenuItem[] = [
  { name: "Brahmaputra Breeze", description: "Refreshing litchi, mint, and elderflower mocktail.", price: "₹245", category: "Mocktails" },
  { name: "Guwahati Gold", description: "Signature whiskey sour with a hint of local honey.", price: "₹495", category: "Cocktails" },
  { name: "Midnight Skyline", description: "Gin, butterfly pea tea, and tonic with a neon glow.", price: "₹525", category: "Cocktails" },
  { name: "Vintage Cabernet", description: "Premium red wine from our select cellar.", price: "₹750", category: "Premium" },
];

const REVIEWS = [
  { name: "Ananya S.", text: "The best sunset view in Guwahati! The cocktails are world-class.", rating: 5 },
  { name: "Rahul K.", text: "Perfect for date nights. The vibe is unmatched.", rating: 5 },
  { name: "Priya M.", text: "Aesthetic interiors and great music. Highly recommended!", rating: 4 },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-display font-bold tracking-tighter">
          GUWAHATI<span className="text-gold">HEIGHTS</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#menu" className="hover:text-gold transition-colors">Menu</a>
          <a href="#experience" className="hover:text-gold transition-colors">Experience</a>
          <a href="#events" className="hover:text-gold transition-colors">Events</a>
          <a href="#about" className="hover:text-gold transition-colors">About</a>
        </div>
        <a href="#booking" className="bg-gold hover:bg-gold-light text-night px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
          BOOK A TABLE
        </a>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=1920" 
        alt="Rooftop View" 
        className="w-full h-full object-cover opacity-40 scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-transparent to-night" />
    </div>

    <div className="relative z-10 text-center px-6 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-gold font-display font-medium tracking-[0.3em] uppercase mb-4 block">Guwahati's Premier Skyline Lounge</span>
        <h1 className="text-5xl md:text-8xl font-display font-bold leading-[0.9] mb-8">
          ELEVATE YOUR <br /> <span className="text-transparent bg-clip-text gold-gradient">SENSES</span>
        </h1>
        <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Experience the perfect blend of gourmet dining, signature cocktails, and breathtaking city views from the highest point in town.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#booking" className="w-full sm:w-auto bg-gold text-night px-10 py-4 rounded-full font-bold text-lg hover:bg-gold-light transition-all flex items-center justify-center gap-2 group">
            RESERVE NOW <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#menu" className="w-full sm:w-auto glass px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            VIEW MENU
          </a>
        </div>
      </motion.div>
    </div>

    {/* Floating Badges */}
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8 text-xs font-bold tracking-widest opacity-50 uppercase">
      <div className="flex items-center gap-2"><Utensils size={14} /> Fine Dining</div>
      <div className="flex items-center gap-2"><GlassWater size={14} /> Mixology</div>
      <div className="flex items-center gap-2"><Music size={14} /> Live Beats</div>
    </div>
  </section>
);

const MenuSection = () => {
  const [activeTab, setActiveTab] = useState<'food' | 'drinks'>('food');

  return (
    <section id="menu" className="py-24 px-6 bg-night-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl mb-4">THE CURATED MENU</h2>
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={() => setActiveTab('food')}
              className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'food' ? "bg-gold text-night" : "glass text-white"}`}
            >
              FOOD
            </button>
            <button 
              onClick={() => setActiveTab('drinks')}
              className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'drinks' ? "bg-gold text-night" : "glass text-white"}`}
            >
              DRINKS
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {(activeTab === 'food' ? FOOD_MENU : DRINKS_MENU).map((item, idx) => (
            <motion.div 
              key={item.name}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group flex justify-between items-start border-b border-white/10 pb-6 hover:border-gold/50 transition-colors"
            >
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-display group-hover:text-gold transition-colors">{item.name}</h3>
                  {item.isVeg !== undefined && (
                    <span className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                  )}
                </div>
                <p className="text-white/50 text-sm font-light italic">{item.description}</p>
              </div>
              <div className="text-xl font-display text-gold">{item.price}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-6 uppercase tracking-widest">Prices are exclusive of taxes</p>
          <button className="glass px-8 py-3 rounded-full text-sm font-bold hover:bg-white/10 transition-all">
            DOWNLOAD FULL PDF MENU
          </button>
        </div>
      </div>
    </section>
  );
};

const BookingSection = () => {
  const [formData, setFormData] = useState({ name: '', date: '', time: '', guests: '2' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, this would send data to Firebase/Backend
  };

  return (
    <section id="booking" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-[120px] rounded-full -mr-48 -mt-48" />
      
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1">
          <h2 className="text-4xl md:text-6xl mb-6">RESERVE YOUR <br /> <span className="text-gold">MOMENT</span></h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Weekends at Guwahati Heights are highly sought after. We recommend booking at least 48 hours in advance to secure the best skyline view tables.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-gold">
              <Users size={20} />
              <span className="text-white font-medium">Limited seating available for sunset hours</span>
            </div>
            <div className="flex items-center gap-4 text-gold">
              <Calendar size={20} />
              <span className="text-white font-medium">Open daily from 12:00 PM to 12:00 AM</span>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[450px] glass p-8 rounded-3xl relative z-10">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gold/20 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar size={32} />
              </div>
              <h3 className="text-2xl mb-2">Request Received!</h3>
              <p className="text-white/60 mb-8">We'll call you shortly to confirm your reservation.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-gold font-bold hover:underline"
              >
                Make another booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                <input 
                  type="text" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Date</label>
                  <input 
                    type="date" required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Time</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none"
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                  >
                    <option value="19:00">07:00 PM</option>
                    <option value="20:00">08:00 PM</option>
                    <option value="21:00">09:00 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Guests</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none"
                  value={formData.guests}
                  onChange={e => setFormData({...formData, guests: e.target.value})}
                >
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full bg-gold text-night py-4 rounded-xl font-bold text-lg hover:bg-gold-light transition-all shadow-lg shadow-gold/20">
                CONFIRM RESERVATION
              </button>
              <p className="text-center text-[10px] text-white/30 uppercase tracking-tighter">
                By clicking, you agree to our reservation policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const ExperienceGrid = () => (
  <section id="experience" className="py-24 px-6 bg-night">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl mb-4">THE EXPERIENCE</h2>
          <p className="text-white/50 max-w-md">Capture the magic of Guwahati's skyline. Every corner is a story waiting to be told.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-3xl font-display text-gold">4.8</div>
            <div className="text-[10px] uppercase tracking-widest opacity-50">Google Rating</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className="text-3xl font-display text-gold">15k+</div>
            <div className="text-[10px] uppercase tracking-widest opacity-50">Followers</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
        <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex items-end">
            <p className="font-display text-xl">Signature Mixology</p>
          </div>
        </div>
        <div className="relative group overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
        </div>
        <div className="relative group overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
        </div>
        <div className="col-span-2 relative group overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex items-end">
            <p className="font-display text-xl">Nightlife Vibes</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const EventsSection = () => (
  <section id="events" className="py-24 px-6 bg-night-light relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gold/5 to-transparent" />
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl mb-4">WEEKLY VIBES</h2>
        <p className="text-white/50">There's always a reason to celebrate at the Heights.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { day: "WEDNESDAY", title: "Ladies Night", desc: "Complimentary cocktails for the ladies from 8 PM onwards.", icon: <GlassWater /> },
          { day: "FRIDAY", title: "Skyline Sessions", desc: "Live acoustic performances by top local artists.", icon: <Music /> },
          { day: "SATURDAY", title: "Neon Pulse", desc: "The city's best DJs spinning deep house and techno.", icon: <Users /> },
        ].map((event) => (
          <div key={event.day} className="glass p-8 rounded-3xl hover:border-gold/30 transition-all group">
            <div className="w-12 h-12 bg-gold/10 text-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {event.icon}
            </div>
            <span className="text-gold text-xs font-bold tracking-widest uppercase mb-2 block">{event.day}</span>
            <h3 className="text-2xl mb-4">{event.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">{event.desc}</p>
            <a href="#booking" className="text-sm font-bold flex items-center gap-2 hover:text-gold transition-colors">
              JOIN THE PARTY <ChevronRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-night pt-24 pb-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="text-3xl font-display font-bold tracking-tighter mb-6">
            GUWAHATI<span className="text-gold">HEIGHTS</span>
          </div>
          <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
            The ultimate rooftop destination in Guwahati. Experience luxury, taste, and the best views the city has to offer.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-gold transition-colors"><Music size={20} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold">Visit Us</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li className="flex items-start gap-3"><MapPin size={18} className="text-gold shrink-0" /> 7th Floor, Skyline Plaza, <br />GS Road, Guwahati, Assam</li>
            <li className="flex items-center gap-3"><Phone size={18} className="text-gold" /> +91 98765 43210</li>
            <li className="flex items-center gap-3"><Clock size={18} className="text-gold" /> 12:00 PM - 12:00 AM</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold">Quick Links</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
            <li><a href="#booking" className="hover:text-white transition-colors">Reservations</a></li>
            <li><a href="#events" className="hover:text-white transition-colors">Events</a></li>
            <li><a href="#experience" className="hover:text-white transition-colors">Gallery</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-white/20">
        <p>© 2026 Guwahati Heights. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-night min-h-screen selection:bg-gold selection:text-night">
      <Navbar />
      <main>
        <Hero />
        <ExperienceGrid />
        <MenuSection />
        <EventsSection />
        <BookingSection />
        
        {/* Social Proof / Reviews */}
        <section className="py-24 px-6 bg-night">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#D4AF37" className="text-gold" />)}
            </div>
            <div className="relative">
              <span className="absolute -top-12 left-0 text-9xl text-gold/10 font-serif">“</span>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-2xl md:text-3xl font-display italic leading-relaxed mb-8"
              >
                {REVIEWS[0].text}
              </motion.div>
              <p className="text-gold font-bold uppercase tracking-widest">- {REVIEWS[0].name}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
