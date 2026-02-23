import React, { useState, useEffect, useRef } from 'react';
import {
  Dog,
  ShowerHead,
  Home,
  CheckCircle,
  Camera,
  Info,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  Scissors,
  Truck,
  CalendarCheck,
  ChevronRight,
  Star,
  Heart,
  Clock,
  Sparkles
} from 'lucide-react';

// --- Reusable Components ---

const SectionWaveTop = ({ color = "fill-white" }) => (
  <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180 z-10">
    <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={color}></path>
    </svg>
  </div>
);

const SectionWaveBottom = ({ color = "fill-white" }) => (
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10">
    <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={color}></path>
    </svg>
  </div>
);

const RevealOnScroll = ({ children, delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`${className} ${isVisible ? 'animate-in' : 'opacity-0'}`}>
      {children}
    </div>
  );
};

// --- Page Components ---

const HomePage = ({ setActivePage }) => (
  <div className="w-full">
    {/* Hero Section with Soft Curve */}
    <section className="relative min-h-screen pt-32 pb-20 md:pt-40 flex items-center bg-[#4B0082]">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-20">
       
        {/* Hero Text */}
        <div className="text-white space-y-8 animate-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm">
            <Sparkles size={16} className="text-purple-300" />
            <span className="text-sm font-semibold tracking-wide text-purple-100">Premium Mobile Grooming</span>
          </div>
         
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
            Compassionate <br/>
            <span className="text-purple-200">Care for Pets.</span>
          </h1>
         
          <p className="text-lg md:text-xl text-purple-100 leading-relaxed max-w-lg opacity-90">
            We bring the luxury salon experience directly to your driveway.
            Stress-free, cage-free, and convenient.
          </p>
         
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="https://barklet.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-[#4B0082] rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all text-center"
            >
              Book Appointment
            </a>
            <button
              onClick={() => setActivePage('services')}
              className="px-8 py-4 bg-[#6A0DAD] text-white rounded-full font-bold text-lg shadow-lg hover:bg-[#7B1FA2] transition-all flex items-center justify-center gap-2"
            >
              Our Services <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Hero Image - Floating with Blob Effect */}
        <div className="relative z-10 hidden md:block animate-in fade-in zoom-in duration-1000">
          {/* Decorative Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-500/20 rounded-full blur-3xl"></div>
         
          <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/10 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-700">
             {/* Updated Main Graphic: Replace src with your local file path (e.g., './assets/image (3).jpg') to use your branded image */}
            <img
              src="https://images.unsplash.com/photo-1588022274191-49b8004f24c3?auto=format&fit=crop&q=80&w=1200"
              alt="White Poodle Banner"
              className="w-full h-auto object-cover"
            />
          </div>
         
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
            <div className="bg-[#4B0082] p-3 rounded-full text-white">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Call Us</p>
              <p className="text-[#4B0082] font-bold">(555) 123-PAWS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <SectionWaveBottom color="fill-white" />
    </section>

    {/* About Section - Clean & Friendly */}
    <section className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
             <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#F3E5F5] rounded-full z-0"></div>
             <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#F3E5F5] rounded-full z-0"></div>
             <img
               src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
               className="relative z-10 rounded-[2rem] shadow-xl w-full object-cover h-[500px]"
               alt="Grooming love"
             />
          </div>
         
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-extrabold text-[#4B0082]">
              We Bring the Salon <br/>
              <span className="text-purple-400">To Your Doorstep.</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              At Dog Plus, we believe that grooming shouldn't be a chore—it should be a luxury.
              Our state-of-the-art mobile units provide a quiet, cage-free environment where your pet
              receives undivided attention.
            </p>
           
            <ul className="space-y-4 pt-4">
              {[
                "100% Cage-Free Environment",
                "One-on-One Personalized Attention",
                "Premium Organic Products",
                "Fully Sanitized Mobile Vans"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="bg-[#4B0082] rounded-full p-1">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    {/* Services Preview - Cards Style */}
    <section className="py-28 bg-[#F8F5FA] relative">
      <SectionWaveTop color="fill-white" />
     
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealOnScroll className="text-center mb-16">
          <span className="text-[#4B0082] font-bold uppercase tracking-wider text-sm">What We Do</span>
          <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Premium Services</h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Card 1 */}
           <RevealOnScroll delay={0} className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-b-4 border-[#4B0082] group hover:-translate-y-2">
             <div className="w-16 h-16 bg-[#F3E5F5] rounded-2xl flex items-center justify-center mb-6 text-[#4B0082] group-hover:bg-[#4B0082] group-hover:text-white transition-colors">
               <Scissors size={32} />
             </div>
             <h3 className="text-2xl font-bold text-gray-900 mb-3">Full Grooming</h3>
             <p className="text-gray-500 mb-6 leading-relaxed">
               Complete styling including bath, fluff dry, haircut, nail trim, and ear cleaning.
             </p>
             <button onClick={() => setActivePage('services')} className="text-[#4B0082] font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
               View Details <ChevronRight size={16} />
             </button>
           </RevealOnScroll>

           {/* Card 2 */}
           <RevealOnScroll delay={100} className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-b-4 border-purple-400 group hover:-translate-y-2">
             <div className="w-16 h-16 bg-[#F3E5F5] rounded-2xl flex items-center justify-center mb-6 text-[#4B0082] group-hover:bg-[#4B0082] group-hover:text-white transition-colors">
               <ShowerHead size={32} />
             </div>
             <h3 className="text-2xl font-bold text-gray-900 mb-3">Bath & Tidy</h3>
             <p className="text-gray-500 mb-6 leading-relaxed">
               Perfect for in-between grooms. Includes bath, brush out, and face/feet trim.
             </p>
             <button onClick={() => setActivePage('services')} className="text-[#4B0082] font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
               View Details <ChevronRight size={16} />
             </button>
           </RevealOnScroll>

           {/* Card 3 */}
           <RevealOnScroll delay={200} className="bg-white rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-b-4 border-[#4B0082] group hover:-translate-y-2">
             <div className="w-16 h-16 bg-[#F3E5F5] rounded-2xl flex items-center justify-center mb-6 text-[#4B0082] group-hover:bg-[#4B0082] group-hover:text-white transition-colors">
               <Sparkles size={32} />
             </div>
             <h3 className="text-2xl font-bold text-gray-900 mb-3">Spa Add-Ons</h3>
             <p className="text-gray-500 mb-6 leading-relaxed">
               Elevate the experience with teeth brushing, blueberry facials, and paw balms.
             </p>
             <button onClick={() => setActivePage('services')} className="text-[#4B0082] font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
               View Details <ChevronRight size={16} />
             </button>
           </RevealOnScroll>
        </div>
      </div>
     
      <SectionWaveBottom color="fill-[#4B0082]" />
    </section>

    {/* CTA Strip */}
    <section className="py-24 bg-[#4B0082] text-white text-center relative z-20">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Pamper Your Pup?</h2>
        <p className="text-purple-200 mb-10 max-w-2xl mx-auto text-lg">
          Join the Dog Plus family today and give your pet the royal treatment they deserve.
        </p>
        <a
          href="https://barklet.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-[#4B0082] px-10 py-5 rounded-full font-bold uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
        >
          Book Now
        </a>
      </RevealOnScroll>
    </section>
  </div>
);

const ServicesPage = ({ colors }) => (
  <div className="pt-32 pb-24 bg-[#F8F5FA] min-h-screen relative">
    <SectionWaveTop color="fill-[#4B0082]" />
    <div className="h-40 bg-[#4B0082] absolute top-0 w-full"></div>
   
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <RevealOnScroll className="text-center mb-20 text-white">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Menu</h2>
        <p className="text-purple-100 text-lg max-w-2xl mx-auto">
          We offer a curated selection of grooming and care services designed for the modern pet.
        </p>
      </RevealOnScroll>

      <div className="space-y-8">
        {/* Service Item 1 */}
        <RevealOnScroll className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3">
               <img src="https://images.unsplash.com/photo-1596797038583-a8d67a104383?auto=format&fit=crop&q=80&w=600" className="w-full h-64 object-cover rounded-3xl shadow-md" alt="Grooming" />
            </div>
            <div className="w-full md:w-2/3">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <h3 className="text-3xl font-bold text-[#4B0082]">Mobile Grooming</h3>
                   <div className="flex items-center gap-2 mt-2 text-yellow-500">
                     <Star size={16} fill="currentColor" />
                     <Star size={16} fill="currentColor" />
                     <Star size={16} fill="currentColor" />
                     <Star size={16} fill="currentColor" />
                     <Star size={16} fill="currentColor" />
                     <span className="text-gray-400 text-sm ml-2">(Most Popular)</span>
                   </div>
                </div>
                <span className="text-2xl font-bold text-gray-900">$85+</span>
              </div>
             
              <p className="text-gray-600 leading-relaxed mb-6">
                Our signature service. Includes a warm hydro-massage bath, blueberry facial, fluff drying by hand, nail trimming, ear cleaning, and a breed-specific haircut.
              </p>
             
              <div className="flex flex-wrap gap-3 mb-8">
                 {['Full Styling', 'Sanitary Trim', 'Paw Pad Shave', 'Fresh Breath'].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-purple-50 text-[#4B0082] rounded-full text-sm font-semibold">{tag}</span>
                 ))}
              </div>
             
              <a href="https://barklet.com" className="w-full md:w-auto inline-block text-center px-8 py-3 bg-[#4B0082] text-white rounded-full font-bold shadow-md hover:bg-black transition-colors">Book This Service</a>
            </div>
        </RevealOnScroll>

        {/* Service Item 2 */}
        <RevealOnScroll className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row gap-8 items-center opacity-80 grayscale hover:grayscale-0 hover:opacity-100">
            <div className="w-full md:w-1/3">
               <img src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&q=80&w=600" className="w-full h-64 object-cover rounded-3xl shadow-md" alt="Boarding" />
            </div>
            <div className="w-full md:w-2/3">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <h3 className="text-3xl font-bold text-[#4B0082]">Boutique Boarding</h3>
                   <span className="inline-block mt-2 bg-purple-100 text-[#4B0082] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Coming Soon</span>
                </div>
              </div>
             
              <p className="text-gray-600 leading-relaxed mb-6">
                A luxury staycation for your pup. Our upcoming facility will feature private suites, orthopedic bedding, and 24/7 personalized care.
              </p>
             
              <div className="flex flex-wrap gap-3 mb-8">
                 {['Private Suites', 'Group Play', 'Webcam Access', 'Climate Control'].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-gray-50 text-gray-500 rounded-full text-sm font-semibold">{tag}</span>
                 ))}
              </div>
             
              <button className="w-full md:w-auto px-8 py-3 bg-gray-200 text-gray-500 rounded-full font-bold cursor-not-allowed">Join Waitlist</button>
            </div>
        </RevealOnScroll>
      </div>
    </div>
  </div>
);

const WhyUsPage = ({ colors }) => (
  <div className="py-24">
    <div className="max-w-6xl mx-auto px-6">
      <RevealOnScroll className="mb-16 text-center">
        <span className="text-[#4B0082] font-bold uppercase tracking-wider text-sm">Why Choose Us</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">The Dog Plus Difference</h2>
      </RevealOnScroll>

      {/* Feature 1 */}
      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <RevealOnScroll className="w-full md:w-1/2">
           <div className="relative">
             <div className="absolute inset-0 bg-[#4B0082] rounded-[3rem] transform rotate-3 opacity-10"></div>
             <img src="https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=800" className="relative rounded-[3rem] shadow-2xl transform -rotate-2 hover:rotate-0 transition-all duration-500" alt="Dog in Park" />
           </div>
        </RevealOnScroll>
        <RevealOnScroll delay={100} className="w-full md:w-1/2 space-y-6">
           <div className="w-16 h-16 bg-[#F3E5F5] rounded-full flex items-center justify-center text-[#4B0082]">
              <ShieldCheck size={32} />
           </div>
           <h3 className="text-3xl font-bold text-gray-900">Safety First Protocol</h3>
           <p className="text-gray-600 text-lg leading-relaxed">
              Our vans are sanitized with hospital-grade cleaners between every appointment.
              We maintain a strict one-dog-at-a-time policy, eliminating the risk of dog-to-dog altercations or disease spread.
           </p>
        </RevealOnScroll>
      </div>

      {/* Feature 2 (Reverse) */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-20">
        <RevealOnScroll className="w-full md:w-1/2">
           <div className="relative">
             <div className="absolute inset-0 bg-purple-400 rounded-[3rem] transform -rotate-3 opacity-10"></div>
             <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" className="relative rounded-[3rem] shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500" alt="Happy Dog" />
           </div>
        </RevealOnScroll>
        <RevealOnScroll delay={100} className="w-full md:w-1/2 space-y-6">
           <div className="w-16 h-16 bg-[#F3E5F5] rounded-full flex items-center justify-center text-[#4B0082]">
              <Home size={32} />
           </div>
           <h3 className="text-3xl font-bold text-gray-900">Ultimate Convenience</h3>
           <p className="text-gray-600 text-lg leading-relaxed">
              We know your time is valuable. No more driving back and forth to the salon.
              We park right in your driveway, requiring only a flat surface to operate. You can work while we work.
           </p>
        </RevealOnScroll>
      </div>

       {/* Feature 3 */}
       <div className="flex flex-col md:flex-row items-center gap-12">
        <RevealOnScroll className="w-full md:w-1/2">
           <div className="relative">
             <div className="absolute inset-0 bg-[#4B0082] rounded-[3rem] transform rotate-3 opacity-10"></div>
             <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800" className="relative rounded-[3rem] shadow-2xl transform -rotate-2 hover:rotate-0 transition-all duration-500" alt="Dog Bonding" />
           </div>
        </RevealOnScroll>
        <RevealOnScroll delay={100} className="w-full md:w-1/2 space-y-6">
           <div className="w-16 h-16 bg-[#F3E5F5] rounded-full flex items-center justify-center text-[#4B0082]">
              <Heart size={32} />
           </div>
           <h3 className="text-3xl font-bold text-gray-900">Relationship Based Care</h3>
           <p className="text-gray-600 text-lg leading-relaxed">
              We aim to build a lasting bond with your dog. By seeing the same groomer in a quiet environment,
              even anxious dogs learn to love their spa day and look forward to our arrival.
           </p>
        </RevealOnScroll>
      </div>
    </div>
  </div>
);

const PhotosPage = ({ colors }) => {
  const images = [
    "https://images.unsplash.com/photo-1596797038583-a8d67a104383?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1591768793355-74d7c836049c?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1516734415478-0e7887556a31?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1444212477490-ca40a0fd5413?auto=format&fit=crop&q=80&w=600"
  ];

  return (
    <div className="pt-32 pb-24 px-6 bg-[#F8F5FA] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll className="text-center mb-16">
          <span className="text-[#4B0082] font-bold uppercase tracking-wider text-sm">Portfolio</span>
          <h2 className="text-4xl font-extrabold text-[#4B0082]">Happy Customers</h2>
        </RevealOnScroll>
       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <RevealOnScroll key={i} delay={i * 100} className="relative group overflow-hidden rounded-[2rem] aspect-square bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="w-full h-full overflow-hidden relative">
                <img src={img} alt="Pet" className="w-full h-full object-cover transform transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#4B0082]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-center">
                  <div>
                     <Dog className="text-white mx-auto mb-2" size={32} />
                     <h4 className="text-white font-bold text-xl">Fresh & Clean</h4>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdditionalInfoPage = ({ colors }) => {
  const [subTab, setSubTab] = useState('policies');

  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <RevealOnScroll className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#4B0082] mb-8">Client Information</h2>
         
          <div className="inline-flex bg-[#F8F5FA] p-2 rounded-full">
            <button
              onClick={() => setSubTab('policies')}
              className={`px-8 py-3 font-bold rounded-full text-sm transition-all ${
                subTab === 'policies' ? 'bg-[#4B0082] text-white shadow-md' : 'text-gray-500 hover:text-[#4B0082]'
              }`}
            >
              Policies
            </button>
            <button
              onClick={() => setSubTab('faq')}
              className={`px-8 py-3 font-bold rounded-full text-sm transition-all ${
                subTab === 'faq' ? 'bg-[#4B0082] text-white shadow-md' : 'text-gray-500 hover:text-[#4B0082]'
              }`}
            >
              FAQ
            </button>
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="bg-[#F8F5FA] rounded-[3rem] p-8 md:p-16 shadow-lg border border-purple-50">
          {subTab === 'policies' ? (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
              {[
                { title: "Cancellation Policy", text: "We require 24 hours notice for all cancellations. Appointments cancelled with less than 24 hours notice will incur a fee of 50% of the service price." },
                { title: "Aggressive Dog Policy", text: "We reserve the right to refuse service to pets with severe aggression. If we cannot safely groom your pet, we will stop the service and charge only for the portion completed." },
                { title: "Matting Policy", text: "We prioritize humanity over vanity. We will not brush out severe matting as it is painful. Matted coats will be shaved to start fresh, and a shave-down fee may apply." }
              ].map((p, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 bg-white p-2 rounded-full h-fit shadow-sm text-[#4B0082]"><Info size={20} /></div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4B0082] mb-2">{p.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              {[
                { q: "What areas do you serve?", a: "We serve the greater metropolitan area within a 15-mile radius of the city center." },
                { q: "Do I need to be home?", a: "For the first appointment, yes. Once we have established a relationship, we can arrange latch-key service." },
                { q: "How long does it take?", a: "Most appointments take between 1 to 2 hours depending on the size of the dog and coat condition." }
              ].map((f, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-[#4B0082] rounded-full"></div> {f.q}</h3>
                  <p className="text-gray-500 pl-4">{f.a}</p>
                </div>
              ))}
            </div>
          )}
        </RevealOnScroll>
      </div>
    </div>
  );
};

const ContactPage = ({ colors }) => (
  <div className="pt-32 pb-24 px-6 bg-[#4B0082] min-h-screen">
    <div className="max-w-5xl mx-auto">
       <div className="text-center mb-16 text-white">
          <h2 className="text-4xl font-extrabold mb-4">Let's Connect</h2>
          <p className="text-purple-200">We're ready to make your pup look their best.</p>
       </div>
       
       <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          <div className="md:w-1/2 p-12 flex flex-col justify-center relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-[100%]"></div>
           
            <h3 className="text-2xl font-bold text-[#4B0082] mb-6 relative z-10">Contact Information</h3>
            <p className="text-gray-500 mb-8 leading-relaxed relative z-10">
              We handle all scheduling securely through Barklet to ensure the most efficient service for you and your pet.
            </p>
           
            <div className="space-y-6 mb-10 relative z-10">
              <div className="flex items-center gap-4 text-gray-700 bg-gray-50 p-4 rounded-2xl">
                <div className="bg-[#4B0082] p-2 rounded-full text-white"><Phone size={20} /></div>
                <span className="font-bold">(555) 123-PAWS</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700 bg-gray-50 p-4 rounded-2xl">
                <div className="bg-[#4B0082] p-2 rounded-full text-white"><Mail size={20} /></div>
                <span className="font-bold">hello@dogplus.com</span>
              </div>
            </div>

            <a
              href="https://barklet.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-[#4B0082] text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-lg hover:shadow-xl relative z-10"
            >
              Book on Barklet
            </a>
          </div>
         
          <div className="md:w-1/2 relative bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800"
              className="absolute inset-0 w-full h-full object-cover"
              alt="Contact"
            />
            <div className="absolute inset-0 bg-[#4B0082] mix-blend-multiply opacity-20"></div>
          </div>
       </div>
    </div>
  </div>
);

// --- Main App Component ---

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'services', label: 'Services' },
    { id: 'photos', label: 'Gallery' },
    { id: 'additional-info', label: 'Info' },
    { id: 'contact', label: 'Contact' },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomePage setActivePage={setActivePage} />;
      case 'why-us': return <WhyUsPage />;
      case 'services': return <ServicesPage />;
      case 'photos': return <PhotosPage />;
      case 'additional-info': return <AdditionalInfoPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white selection:bg-[#4B0082] selection:text-white">
     
      {/* Navigation - Floating & Rounded */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className={`rounded-full px-6 py-3 flex justify-between items-center transition-all duration-300 ${
            scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg border border-gray-100' : 'bg-transparent'
          }`}>
           
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => setActivePage('home')}
            >
              <div className="bg-[#4B0082] p-2 rounded-full text-white overflow-hidden">
                <img
                  src="https://drive.google.com/uc?export=view&id=1yttZmUzlDaPaMVF6Cge1Ds70m4HFI1q6"
                  alt="Poodle Logo"
                  className="w-5 h-5 object-cover rounded-full"
                />
              </div>
              <span className={`text-xl font-extrabold tracking-tight ${
                scrolled ? 'text-[#4B0082]' : 'text-white'
              } ${!scrolled && activePage !== 'home' ? 'text-[#4B0082]' : ''}`}>
                DOG<span className="text-purple-400">+</span>PLUS
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => setActivePage(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    activePage === link.id
                      ? 'bg-[#4B0082] text-white shadow-md'
                      : scrolled
                        ? 'text-gray-600 hover:bg-gray-100'
                        : (activePage === 'home' ? 'text-white/90 hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100')
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
               <a
                href="https://barklet.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:scale-105 ${
                  scrolled
                    ? 'bg-[#4B0082] text-white'
                    : 'bg-white text-[#4B0082]'
                }`}
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 rounded-full ${
                scrolled || activePage !== 'home' ? 'text-[#4B0082] bg-gray-100' : 'text-white bg-white/20'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Full Screen Mobile Menu */}
        <div className={`fixed inset-0 bg-[#4B0082] z-40 transform transition-transform duration-500 ease-in-out flex flex-col justify-center items-center ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 text-white bg-white/20 p-3 rounded-full"
           >
             <X size={32} />
           </button>
           
           <div className="space-y-6 text-center">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setIsMenuOpen(false);
                }}
                className="block text-4xl font-extrabold text-white hover:text-purple-300 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://barklet.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-block px-12 py-4 bg-white text-[#4B0082] rounded-full text-xl font-bold shadow-xl"
            >
              Book Now
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Boutique Footer with Wave */}
      <footer className="bg-[#4B0082] text-white relative pt-32 pb-10">
        <SectionWaveTop color="fill-[#4B0082]" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-purple-800 pb-12 mb-12 relative z-10">
          <div>
            <h4 className="text-xl font-bold mb-4">DOG<span className="text-purple-400">+</span>PLUS</h4>
            <p className="text-purple-200">Premium mobile grooming for your beloved pets.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-purple-200">
              <li><button onClick={() => setActivePage('services')} className="hover:text-white">Mobile Grooming</button></li>
              <li><button onClick={() => setActivePage('services')} className="hover:text-white">Bath & Tidy</button></li>
              <li><button onClick={() => setActivePage('services')} className="hover:text-white">Spa Add-Ons</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-purple-200">
              <li><button onClick={() => setActivePage('why-us')} className="hover:text-white">Why Us</button></li>
              <li><button onClick={() => setActivePage('photos')} className="hover:text-white">Gallery</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-white">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Info</h4>
            <ul className="space-y-2 text-purple-200">
              <li><button onClick={() => setActivePage('additional-info')} className="hover:text-white">Policies</button></li>
              <li><button onClick={() => setActivePage('additional-info')} className="hover:text-white">FAQ</button></li>
              <li><a href="https://barklet.com" className="hover:text-white">Book Now</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-purple-300 relative z-10">
          <p>© {new Date().getFullYear()} Dog Plus LLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
