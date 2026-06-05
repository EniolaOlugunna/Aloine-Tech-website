import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  Code, 
  Cloud, 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  Users, 
  CheckCircle, 
  Calendar, 
  ChevronRight, 
  GraduationCap, 
  Building, 
  Send, 
  MessageSquare, 
  Settings, 
  Activity, 
  Sparkles, 
  Clock, 
  Lock, 
  Volume2, 
  VolumeX, 
  HelpCircle,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Award,
  Globe,
  Menu,
  X
} from 'lucide-react';

import AloineLogo from './components/AloineLogo';
import SolutionDetails from './components/SolutionDetails';
import RFPArchitect from './components/RFPArchitect';
import TechCoreGrid from './components/TechCoreGrid';
import ThreeDCard from './components/ThreeDCard';
import BlogInsights from './components/BlogInsights';
import SederXDemoModal from './components/SederXDemoModal';
import AdminWorkstation from './components/AdminWorkstation';

function TypistTagline() {
  const taglines = [
    "Where connection meets digital innovation.",
    "SederX: Modern school administration framework.",
    "Integrated SMS notification hub with 99.98% delivery.",
    "Intuitive web tech designed to eliminate paper trails.",
    "Sovereign products built for local communities to thrive.",
    "Aloine Technologies: We Build, You Thrive.",
    "Empowering institutions with smart, approachable tools.",
    "Bridging the gap between tech and tangible impact.",
    "Crafting software that connects and elevates.",
    "From code to community: Aloine's mission in action.",
    "Aloine Technologies: The cradle of web solutions."
  ];

  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: any;
    const fullText = taglines[currentLineIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length - 1));
      }, 20);
    } else {
      timer = setTimeout(() => {
        setDisplayText(fullText.substring(0, displayText.length + 1));
      }, 45);
    }

    if (!isDeleting && displayText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentLineIndex((prev) => (prev + 1) % taglines.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentLineIndex]);

  return (
    <div className="flex items-center justify-center gap-1.5 min-h-[32px] text-center px-4 select-none">
      <span className="text-teal-200 font-mono text-xs font-bold uppercase tracking-wider">
        {displayText}
      </span>
      <span className="w-1.5 h-3.5 bg-[#26A69A] animate-pulse shrink-0 inline-block" />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [timeStr, setTimeStr] = useState('');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminWorkstationOpen, setAdminWorkstationOpen] = useState(false);

  // Contact form submission state
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    email: '',
    inquiryType: 'SederX Demo Request',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Interactive office map location focus
  const [focusedLocation, setFocusedLocation] = useState<'abuja' | null>('abuja');

  useEffect(() => {
    // Keep local clock synced (approachable timezone display)
    const interval = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toUTCString().replace('GMT', 'UTC'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
    }, 1000);
  };

  // Physical Location descriptions for the interactive map
  const offices = {
    abuja: {
      city: 'Abuja, Nigeria',
      enclave: 'The Innovation Lab',
      address: 'Gudu, Abuja',
      time: 'Africa/Lagos',
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F4] text-brand-teal font-sans selection:bg-[#26A69A]/30 selection:text-brand-teal relative overflow-x-clip">
      
      {/* Interactive geometric background grids */}
      <TechCoreGrid />

      {/* NAVBAR */}
      <header className="sticky top-0 w-full bg-[#F9F9F4]/90 backdrop-blur-xl border-b border-[#004D40]/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo with abstract A path */}
          <div 
            onClick={() => {
              setMobileMenuOpen(false);
              handleNavClick('home');
            }} 
            className="cursor-pointer group flex items-center"
          >
            <AloineLogo showText={true} />
          </div>

          {/* Navigation Anchors */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#004D40]/5 p-1 rounded-full border border-[#004D40]/10 font-mono text-[11px] font-bold tracking-wider uppercase">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'products', label: 'Products' },
              { id: 'solutions', label: 'Solutions' },
              { id: 'blog', label: 'Journal & Blog' },
              { id: 'contact', label: 'Contact' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleNavClick(tab.id)}
                className={`px-4 py-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-[#004D40] text-white shadow-xs' 
                    : 'text-[#004D40]/70 hover:text-[#004D40] hover:bg-[#004D40]/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Action Widgets / Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Quick Consultation Trigger - Desktop only */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick('planner');
              }}
              className="hidden sm:flex bg-[#004D40]/5 border border-[#004D40]/25 text-brand-teal hover:bg-[#004D40] hover:text-white font-mono font-bold text-[10px] px-3 py-2.5 rounded-xl transition-all duration-300 items-center gap-1 active:scale-[0.98] cursor-pointer"
            >
              Plan SederX
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Open/Close Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden p-2.5 text-brand-teal hover:bg-[#004D40]/5 rounded-xl transition-colors border border-[#004D40]/10 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile menu dropdown with smooth layout height animation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden border-t border-[#004D40]/10 bg-[#F9F9F4] overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'products', label: 'Products' },
                  { id: 'solutions', label: 'Solutions' },
                  { id: 'blog', label: 'Journal & Blog' },
                  { id: 'contact', label: 'Contact' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleNavClick(tab.id);
                    }}
                    className={`w-full text-left px-5 py-3.5 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id 
                        ? 'bg-[#004D40] text-teal-100 shadow-xs' 
                        : 'text-[#004D40]/70 hover:text-[#004D40] hover:bg-[#004D40]/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                {/* Mobile Extra CTA button */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleNavClick('planner');
                  }}
                  className="w-full text-center mt-2 bg-[#004D40] text-[#F9F9F4] font-bold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer"
                >
                  Plan SederX
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MASTER APPLICATION CONTENT SECTION */}
      <main className="relative z-10">
        
        {/* SECTION 1: HOME */}
        <section id="home" className="scroll-mt-20 pt-12 md:pt-20 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Home Left Info Description */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
              {/* Telemetry UTC Clock */}
              <div className="flex items-center gap-3 bg-[#004D40]/5 border border-[#004D40]/10 px-4 py-2.5 rounded-xl font-mono text-[10px] text-brand-teal font-bold shadow-3xs">
                <Clock className="w-3.5 h-3.5 text-[#26A69A]" />
                <span>SECURE TERMINAL TIME:</span>
                <span className="text-[#004D40] font-bold tabular-nums uppercase">{timeStr || 'Syncing UTC clock...'}</span>
              </div>

              {/* Tagline */}
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-sans font-extrabold tracking-tight text-brand-teal leading-[1.05] max-w-2xl">
                Building Smarter <br />
                <span className="font-serif italic font-light text-[#26A69A]">Web Solutions.</span>
              </h1>

              {/* Approachable Descriptive Intro */}
              <p className="max-w-xl text-base text-slate-700 font-sans leading-relaxed">
                Aloine Technologies develops, structures, and produces intuitive software products that empower educational institutions and high-forward local businesses to thrive under less administrative overhead. We make tech that connects.
              </p>

              {/* Core numbers showcase */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-y border-[#004D40]/15 py-6 my-2 w-full max-w-xl font-sans">
                <div>
                  <div className="text-[10px] font-mono tracking-wider text-[#004D40]/65 font-bold uppercase">FLAGSHIP BRAND</div>
                  <div className="text-2xl font-extrabold font-sans text-brand-teal mt-1">SederX</div>
                  <div className="text-[9px] font-mono text-[#26A69A] font-bold mt-0.5">School Admin Core</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-wider text-[#004D40]/65 font-bold uppercase">DAILY SYNC RATE</div>
                  <div className="text-2xl font-extrabold font-sans text-brand-teal mt-1">99.98%</div>
                  <div className="text-[9px] font-mono text-[#26A69A] font-bold mt-0.5">SMS Notification Delivery</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono tracking-wider text-[#004D40]/65 font-bold uppercase">SOCIAL IMPACT</div>
                  <div className="text-2xl font-extrabold font-sans text-brand-teal mt-1">We Build</div>
                  <div className="text-[9px] font-mono text-[#26A69A] font-bold mt-0.5">You Thrive</div>
                </div>
              </div>

              {/* CTA triggers */}
              <div className="flex flex-wrap gap-4 w-full">
                <button
                  onClick={() => handleNavClick('products')}
                  className="bg-[#004D40] hover:bg-[#00332a] text-white font-sans font-bold text-xs py-4 px-7 rounded-2xl transition-all duration-300 flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
                >
                  See Our Products
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>

                <button
                  onClick={() => handleNavClick('about')}
                  className="bg-white border border-[#004D40]/30 hover:bg-[#004D40]/5 text-brand-teal font-sans font-bold text-xs py-4 px-7 rounded-2xl transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  Read Our Story
                </button>
              </div>
            </div>

            {/* Home Right 3D Visual Box - Custom Active "Green Board" Console */}
            <div className="lg:col-span-5 flex justify-center items-center relative py-12">
              <div className="absolute inset-0 bg-[#26A69A]/8 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="relative w-80 h-96 sm:w-96 flex items-center justify-center">
                
                {/* Outer tech orbital orbits */}
                <motion.div
                  className="absolute w-[108%] h-[108%] rounded-full border border-[#26A69A]/10 pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#26A69A]/60" />
                </motion.div>

                <motion.div
                  className="absolute w-[118%] h-[118%] rounded-full border border-dashed border-[#26A69A]/10 pointer-events-none"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                />

                {/* 3D card wrapper hosting the Green Board Console */}
                <ThreeDCard className="w-80 sm:w-[340px] h-96 bg-gradient-to-br from-[#00332a] via-[#004D40] to-[#01221b] border border-[#26A69A]/35 shadow-22xl flex flex-col justify-between p-6 rounded-3xl relative overflow-hidden" glowColor="white">
                  
                  {/* Subtle Grid overlay for technical digital board representation */}
                  <div 
                    className="absolute inset-0 opacity-12 pointer-events-none select-none" 
                    style={{ 
                      backgroundImage: 'radial-gradient(#26A69A 1px, transparent 1px)', 
                      backgroundSize: '16px 16px' 
                    }} 
                  />
                  <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#26A69A]/15 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#26A69A]/10 rounded-full blur-2xl pointer-events-none" />

                  {/* Header bar of the dynamic board */}
                  <div className="w-full flex items-center justify-between pb-3 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#26A69A]" />
                    </div>
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#26A69A] font-bold uppercase select-none">
                      Active Board
                    </span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#26A69A] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#26A69A]"></span>
                    </span>
                  </div>

                  {/* Dynamic Floating Logo with Orb and Glow Backdrop */}
                  <div className="relative flex-1 flex items-center justify-center w-full my-4 z-10">
                    <motion.div
                      className="relative p-6 bg-white/5 backdrop-blur-md rounded-full border border-white/10 shadow-inner flex items-center justify-center cursor-none"
                      animate={{
                        y: [0, -10, 0, 10, 0],
                        x: [0, 5, 0, -5, 0],
                        rotate: [0, 2, 0, -2, 0],
                        scale: [1, 1.02, 1, 0.98, 1]
                      }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {/* Interactive soft pulse ring */}
                      <div className="absolute -inset-1 rounded-full border border-[#26A69A]/20 animate-pulse pointer-events-none" />
                      <AloineLogo showText={false} className="w-20 h-20 text-white" />
                    </motion.div>
                  </div>

                  {/* Custom Active Typing Tagline Console Display */}
                  <div className="w-full pt-4 border-t border-white/10 relative z-10">
                    <TypistTagline />
                  </div>

                </ThreeDCard>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION 2: ABOUT US */}
        <section id="about" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* About story left column */}
              <div className="lg:col-span-6 flex flex-col items-start gap-5 text-left">
                <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#26A69A] inline-flex items-center gap-2 px-3 py-1 bg-[#26A69A]/10 rounded-full font-bold">
                  <Award className="w-3.5 h-3.5 animate-pulse" /> THE ALOINE CONTEXT
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-light italic tracking-tight text-brand-teal">
                  Connected <span className="font-bold not-italic font-sans text-brand-teal">Technology + Impact</span>
                </h2>
                
                <div className="prose text-slate-700 text-sm leading-relaxed space-y-4 font-sans font-medium">
                  <p>
                    The word <strong className="text-brand-teal font-extrabold">Aloine</strong> represents the elegant coupling of two core philosophies: <strong className="text-[#26A69A]">“Alo”</strong> (meaning to connect, support, and feed) and <strong className="text-[#26A69A]">“ine”</strong> (the suffix for innovation and tech). 
                  </p>
                  <p>
                    We believe that true software engineering cannot exist in a vacuum of metrics. It only becomes purposeful when integrated with tangible, administrative and social impact. 
                  </p>
                  <p>
                    Our mission is straightforward: <strong className="text-brand-teal">Empower institutions with smart, approachable tools</strong>. We write comprehensive, responsive codebases that replace manual administrative overhead, printing costs, and timing friction, so community leads can thrive.
                  </p>
                </div>

                <div className="flex gap-4 mt-4 text-xs font-mono font-bold text-slate-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-[#26A69A]" /> Approaches focused
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-[#26A69A]" /> Fast-load mobile optimization
                  </div>
                </div>
              </div>

              {/* About team right column */}
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-mono font-bold text-[#004D40]/60 uppercase tracking-widest px-1 text-left">
                  Technology leads & visionaries:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Team member 1 */}
                  <div className="bg-[#F9F9F4] border border-[#004D40]/10 rounded-2xl p-5 text-left shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#004D40] text-teal-100 flex items-center justify-center font-bold text-sm tracking-tight mb-4 select-none">
                      EO
                    </div>
                    <h4 className="text-sm font-bold text-brand-teal font-sans">Eniola Olugunna</h4>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#26A69A] font-bold mt-0.5">Lead / Chief Technology Officer</p>
                    <p className="text-xs text-slate-500 mt-3 font-sans leading-normal">
                      Eniola coordinates our social mission, aligning developer sprint milestones with actual needs identified across partner educational districts.
                    </p>
                  </div>

                  {/* Team member 2 */}
                  <div className="bg-[#F9F9F4] border border-[#004D40]/10 rounded-2xl p-5 text-left shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#26A69A] text-white flex items-center justify-center font-bold text-sm tracking-tight mb-4 select-none">
                      JI
                    </div>
                    <h4 className="text-sm font-bold text-brand-teal font-sans">Joshua Ibitoye</h4>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#26A69A] font-bold mt-0.5">Chief systems designer</p>
                    <p className="text-xs text-slate-500 mt-3 font-sans leading-normal">
                      Joshua directs the core architectures, designing parent-channel SMS webhooks and continuous GPA recalculation layers inside SederX.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#26A69A]/10 rounded-2xl border border-[#26A69A]/20 flex items-start gap-3 text-left">
                  <Sparkles className="w-5 h-5 text-[#26A69A] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-brand-teal font-sans">The Dedicated Outlook</h5>
                    <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                      "We build tools that elevate institutional confidence, removing the friction points that stand between administrators and their goals."
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION 3: PRODUCTS */}
        <section id="products" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-[#F9F9F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            {/* Header */}
            <div className="max-w-3xl mx-auto mb-14">
              <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#26A69A] block mb-2 font-bold select-none">
                OUR FUNCTIONAL SAAS PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light italic tracking-tight text-brand-teal mb-3">
                Intelligent Products, <span className="font-bold not-italic font-sans text-brand-teal">Approachable Design</span>
              </h2>
              <p className="text-sm text-slate-700 max-w-xl mx-auto font-sans leading-relaxed">
                Aloine develops independent tech endpoints designed around classroom management, remote lesson sharing, and regional SaaS operations. Discover our modular engines below.
              </p>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch font-sans text-left">
              
              {/* Product 1: SederX */}
              <div className="md:col-span-8 bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center justify-between border-b border-[#004D40]/10 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#004D40]/5 text-[#26A69A]">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold text-brand-teal font-sans select-none tracking-tight">SederX</h3>
                        <p className="text-[10px] font-mono text-slate-500 font-bold uppercase mt-0.5">School Management System</p>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full font-bold">
                      Flagship Core
                    </span>
                  </div>

                  <p className="text-[#004D40]/65 text-xs font-mono font-bold uppercase tracking-wider mb-2">System Overview</p>
                  <p className="text-sm text-slate-700 leading-relaxed font-sans mb-6 font-medium">
                    Maintain orderly school operations. SederX coordinates daily check-ins, continuous grade calculations, class scheduling, and unified communication channels. It handles high-capacity data while keeping interfaces approachable and friendly.
                  </p>

                  <p className="text-[#004D40]/65 text-xs font-mono font-bold uppercase tracking-wider mb-3">Core Features Built-In</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {[
                      { title: 'Unified Instant SMS Alerts', desc: 'Auto-dispatch check-in or grading reminders.' },
                      { title: 'Responsive Parent Portal', desc: 'Secure, lightweight browser profiles for grades lookups.' },
                      { title: 'Active Class Analytics', desc: 'Visual telemetry counters of tuition recovery and GPA.' },
                      { title: 'Automated Report Cards', desc: 'Compile whole academic board cards with one click.' }
                    ].map((feat, i) => (
                      <div key={i} className="bg-[#004D40]/5 p-3 rounded-xl border border-[#004D40]/10">
                        <h4 className="text-xs font-bold text-brand-teal font-sans mb-1">{feat.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-normal font-sans font-medium">{feat.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-sans font-semibold">
                    * Interactive sandbox demo fully available below.
                  </div>
                  <button
                    onClick={() => setDemoModalOpen(true)}
                    className="bg-[#26A69A] hover:bg-[#004D40] text-white font-sans font-bold text-xs py-3 px-6 rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    Demo SederX
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Product 2: Coming Soon */}
              <div className="md:col-span-4 bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs relative overflow-hidden">
                <div>
                  <div className="flex items-center gap-3 border-b border-[#004D40]/10 pb-4 mb-6">
                    <div className="p-2.5 rounded-xl bg-[#004D40]/5 text-[#26A69A]">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-teal font-sans select-none tracking-tight">AdminAuto</h3>
                      <p className="text-[10px] font-mono text-slate-500 font-bold uppercase mt-0.5">Automated Back-Office</p>
                    </div>
                  </div>

                  <p className="text-[#004D40]/65 text-xs font-mono font-bold uppercase tracking-wider mb-2">Future Roadmap</p>
                  <p className="text-sm text-slate-700 leading-relaxed font-sans mb-6 font-medium">
                     Our upcoming back-office operations suite designed to handle billing queues, parent invoices, parent-teacher scheduling, and regional tuition metrics with zero paper trail.
                  </p>

                  <div className="bg-[#004D40]/5 p-4 rounded-2xl border border-[#004D40]/10">
                    <h4 className="text-xs font-bold text-brand-teal font-sans mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#26A69A]" /> Sovereign Workspace
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-normal font-sans font-medium">
                      Integrated billing engines paired with continuous financial reports.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-4">
                  <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wide">LAUNCH Q4 2026</span>
                  <span className="text-xs font-mono font-bold text-[#26A69A] flex items-center gap-1 capitalize">
                    <Sparkles className="w-3 h-3 text-[#26A69A]" /> Coming soon
                  </span>
                </div>
              </div>
              
            </div>

          </div>
        </section>

        {/* SECTION 4: SOLUTIONS */}
        <section id="solutions" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SolutionDetails />
          </div>
        </section>

        {/* SECTION 5: BLOG / JOURNAL */}
        <section id="blog" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-[#F9F9F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogInsights />
          </div>
        </section>

        {/* INTERACTIVE PLANNER */}
        <section id="planner" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RFPArchitect />
          </div>
        </section>

        {/* SECTION 6: CONTACT */}
        <section id="contact" className="scroll-mt-20 py-24 border-t border-[#004D40]/10 bg-[#F9F9F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Contact Form Left Column */}
              <div className="lg:col-span-5 bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm text-left">
                <div>
                  <h3 className="text-xl font-bold font-sans tracking-tight text-brand-teal">Partner With Aloine</h3>
                  <p className="text-xs text-slate-500 font-sans mt-1">
                    Get in touch to arrange a custom demo or explore a collaborative partner agreement.
                  </p>

                  <AnimatePresence mode="wait">
                    {!formSubmitted ? (
                      <form onSubmit={handleFormSubmit} className="space-y-4 mt-6">
                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="w-full text-xs font-sans text-brand-teal p-3.5 bg-[#F9F9F4] border border-[#004D40]/15 rounded-xl focus:outline-none focus:border-[#26A69A]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                            Institution / School Board Name
                          </label>
                          <input
                            type="text"
                            value={formData.institution}
                            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                            placeholder="Oakwood Academy"
                            className="w-full text-xs font-sans text-brand-teal p-3.5 bg-[#F9F9F4] border border-[#004D40]/15 rounded-xl focus:outline-none focus:border-[#26A69A]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@schoolboard.org"
                            className="w-full text-xs font-sans text-brand-teal p-3.5 bg-[#F9F9F4] border border-[#004D40]/15 rounded-xl focus:outline-none focus:border-[#26A69A]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                            Select Inquiry Subject
                          </label>
                          <select
                            value={formData.inquiryType}
                            onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                            className="w-full text-xs font-sans text-brand-teal p-3.5 bg-[#F9F9F4] border border-[#004D40]/15 rounded-xl focus:outline-none focus:border-[#26A69A] cursor-pointer"
                          >
                            <option value="SederX Demo Request">SederX Demo Request</option>
                            <option value="Become a Strategic Sovereign Partner">Become a Strategic Partner</option>
                            <option value="General Technical Inquiry">Other general query</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5 font-bold">
                            Message
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Briefly describe your school constraints or integration timetable..."
                            className="w-full text-xs font-sans text-brand-teal p-3.5 bg-[#F9F9F4] border border-[#004D40]/15 rounded-xl focus:outline-none focus:border-[#26A69A] resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={formLoading}
                          className="w-full bg-[#004D40] hover:bg-[#00332a] text-white py-3.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-350"
                        >
                          {formLoading ? (
                            <>
                              <Settings className="w-4 h-4 animate-spin" />
                              Submitting details...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Dispatch partner proposal
                            </>
                          )}
                        </button>
                      </form>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-12 text-center text-brand-teal font-sans space-y-4"
                      >
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto scale-110">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <h4 className="text-base font-extrabold font-sans">Proposal Dispatched Successfully</h4>
                        <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                          Thank you, <strong className="text-[#004D40]">{formData.name}</strong>. Our institutional integration directors have logged your query regarding <strong>{formData.inquiryType}</strong> and will follow up with your email inbox within 24 hours.
                        </p>
                        <button
                          onClick={() => {
                            setFormData({ name: '', institution: '', email: '', inquiryType: 'SederX Demo Request', message: '' });
                            setFormSubmitted(false);
                          }}
                          className="text-xs font-bold font-mono tracking-wide text-[#26A69A] hover:text-[#004D40] cursor-pointer pt-4 block mx-auto underline uppercase"
                        >
                          Submit another query
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Offline Stylized Interactive Maps Right Column */}
              <div className="lg:col-span-7 bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#26A69A]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="text-left select-none">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#26A69A]" />
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold uppercase">
                      Physical Enclaves & Coordinates
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-teal font-sans mt-1">Sovereign Offices Map</h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed mt-1">
                    Click the interactive location pin anchors directly on our custom vector layout node below to view corporate coordinates.
                  </p>
                </div>

                {/* Highly elegant customized SVG map */}
                <div className="my-8 relative w-full h-[220px] bg-[#004D40]/5 rounded-2xl border border-[#004D40]/10 flex items-center justify-center overflow-hidden">
                  
                  {/* Styled Background Mesh map contours */}
                  <svg className="absolute inset-0 w-full h-full text-[#26A69A]/15 pointer-events-none" viewBox="0 0 400 200" preserveAspectRatio="none">
                    <path d="M 40 80 Q 90 40 140 90 T 240 60 T 340 110 h 20 v 30 h -340 z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 10" />
                    <circle cx="95" cy="80" r="45" fill="none" stroke="currentColor" strokeWidth="0.8" />
                    <circle cx="280" cy="115" r="75" fill="none" stroke="currentColor" strokeWidth="0.8" />
                  </svg>

                  {/* Pin Abuja, Nigeria */}
                  <button
                    onClick={() => setFocusedLocation('abuja')}
                    className={`absolute hover:scale-125 transition-transform cursor-pointer focus:outline-none ${
                      focusedLocation === 'abuja' ? 'z-30 text-emerald-600 scale-110' : 'text-slate-400 opacity-80'
                    }`}
                    style={{ left: '46%', top: '55%' }}
                  >
                    <div className="relative">
                      {focusedLocation === 'abuja' && (
                        <span className="absolute -top-1 -left-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping opacity-75" />
                      )}
                      <MapPin className="w-6 h-6" />
                    </div>
                  </button>

                  {/* Map labels */}
                  <div className="absolute bottom-3 left-4 text-[8px] font-mono font-bold uppercase tracking-widest text-[#004D40]/55 select-none">
                    Aloine Node-Transit Systems Active
                  </div>
                </div>

                {/* Highlighted office details */}
                <AnimatePresence mode="wait">
                  {focusedLocation && (
                    <motion.div
                      key={focusedLocation}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="bg-[#004D40]/5 p-4 rounded-xl border border-[#004D40]/10 text-left"
                    >
                      <span className="text-[8px] font-mono tracking-widest text-[#26A69A] font-bold block mb-1 uppercase">
                        ACTIVE TARGET SECTOR DETAILS
                      </span>
                      <h4 className="text-sm font-extrabold text-brand-teal font-sans">
                        {offices[focusedLocation].city}
                      </h4>
                      <p className="text-xs text-slate-600 font-sans font-medium mt-1">
                        Enclave: <strong className="text-[#004D40]">{offices[focusedLocation].enclave}</strong>
                      </p>
                      <p className="text-[11px] text-slate-500 font-sans mt-1">
                        Address: <span className="font-semibold">{offices[focusedLocation].address}</span>
                      </p>
                      <p className="text-[9px] font-mono font-bold text-slate-400 mt-2">
                        TIMEZONE REFERENCE: {offices[focusedLocation].time}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

          </div>
        </section>



      </main>

      {/* FOOTER */}
      <footer className="bg-slate-50 border-t border-[#004D40]/15 z-10 relative text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Logo description */}
            <div className="space-y-4">
              <AloineLogo showText={true} />
              <p className="text-[11px] text-slate-600 leading-relaxed font-sans font-medium">
                A professional technology products parent company. Developing secure administrative databases, school management systems (SederX), local e-learning platforms, and cloud integrations with tangible community impact.
              </p>
            </div>

            {/* physical enclaves list */}
            <div className="space-y-3 font-sans">
              <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#004D40] font-bold border-b border-[#004D40]/10 pb-2">
                OFFICE ENCLAVES
              </h4>
              <div className="space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#26A69A]" />
                  <span>Gudu, Abuja, Nigeria (The Innovation Lab)</span>
                </div>
              </div>
            </div>

            {/* Quicklinks */}
            <div className="space-y-3 font-sans">
              <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#004D40] font-bold border-b border-[#004D40]/10 pb-2">
                ACTIVE CHANNELS
              </h4>
              <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                <p className="hover:text-[#26A69A] transition-colors cursor-pointer" onClick={() => handleNavClick('home')}>Home Overview</p>
                <p className="hover:text-[#26A69A] transition-colors cursor-pointer" onClick={() => handleNavClick('products')}>SederX School Admin</p>
                <p className="hover:text-[#26A69A] transition-colors cursor-pointer" onClick={() => handleNavClick('solutions')}>Schools & Business Solutions</p>
                <p className="hover:text-[#26A69A] transition-colors cursor-pointer" onClick={() => handleNavClick('blog')}>Journal & EdTech Trends</p>
                <p className="hover:text-[#26A69A] font-extrabold text-[#004D40]/80 transition-colors cursor-pointer pt-2 mt-2 border-t border-[#004D40]/15 flex items-center gap-1 font-mono text-[9px]" onClick={() => setAdminWorkstationOpen(true)}>
                  <Lock className="w-3 h-3 text-[#26A69A]" />
                  <span>INTERNAL ADMIN PORTAL</span>
                </p>
              </div>
            </div>

            {/* Compliance certifications */}
            <div className="space-y-3 font-mono text-[10px]">
              <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#004D40] font-bold border-b border-[#004D40]/10 pb-2">
                SECURITY STANDARDS
              </h4>
              <div className="space-y-1.5 text-slate-500 font-bold">
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#26A69A]" /> GDPR PRIVACY COMPLIANT
                </p>
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#26A69A]" /> FIPS 140-3 SECURITY STANDARD
                </p>
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#26A69A]" /> REGIONAL TELCO SMS ENCRYPTION
                </p>
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#26A69A]" /> FERPA DATA TRUST VERIFIED
                </p>
              </div>
            </div>

          </div>

          {/* Bottom links */}
          <div className="mt-12 pt-8 border-t border-[#004D40]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-550">
            <div>
              &copy; {new Date().getFullYear()} Aloine Technologies. All rights reserved physically & cryptographically.
            </div>
            <button 
              onClick={() => setAdminWorkstationOpen(true)}
              className="flex items-center gap-1 font-bold hover:text-[#26A69A] cursor-pointer transition-colors border border-[#004D40]/15 bg-[#004D40]/5 px-2.5 py-1.5 rounded-lg text-[9px] font-mono text-[#004D40]/80"
            >
              <Lock className="w-3 h-3 text-[#26A69A]" />
              <span>AL-BRAND::SDR_X_APPROVED_ROOT_SECURE</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Flagship SederX sandbox demo modal */}
      <SederXDemoModal 
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />

      <AnimatePresence>
        {adminWorkstationOpen && (
          <AdminWorkstation onClose={() => setAdminWorkstationOpen(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
