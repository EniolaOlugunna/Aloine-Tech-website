import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  CheckCircle, 
  Sparkles, 
  ChevronRight, 
  Lightbulb, 
  TrendingUp, 
  Clock, 
  Quote 
} from 'lucide-react';
import { Testimonial } from '../types';
import ThreeDCard from './ThreeDCard';

interface AudienceSolution {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  audience: 'Schools' | 'Businesses';
  icon: typeof GraduationCap;
  features: string[];
  metrics: { label: string; value: string }[];
}

const SOLUTIONS: AudienceSolution[] = [
  {
    id: 'solution-schools',
    title: 'Transformative School Ecosystems',
    subtitle: 'Digitizing Academics & School Boards',
    audience: 'Schools',
    icon: GraduationCap,
    description: 'We develop secure, modern operating architectures for primary, secondary, and higher-education institutions. From live parent portals to student directories, SederX provides a high-fidelity system that keeps teachers focused on teaching, and administrators fully in control.',
    features: [
      'Automated check-ins and grade ledger synchronization',
      'Unified parent portal with secure SMS notifications',
      'Advanced demographic and student performance analytics',
      'Intuitive scheduling systems and report card generation'
    ],
    metrics: [
      { label: 'Admin Overhead Saved', value: 'Over 12 hrs/week' },
      { label: 'Parent Engagement Rate', value: '98.4% Registered' },
      { label: 'Grade Recalculation Speed', value: 'Real-time Instant' }
    ]
  },
  {
    id: 'solution-businesses',
    title: 'Enterprise Custom platforms',
    subtitle: 'Innovation Engineered for Growth',
    audience: 'Businesses',
    icon: Briefcase,
    description: 'Our products translate technical complexity into intuitive corporate systems. We tailor bespoke business software, SaaS applications, custom APIs, and analytics grids that automate repetitive internal tasks and maximize organizational productivity.',
    features: [
      'Custom ERP arrays and resource scheduling pipelines',
      'Secure, high-concurrency database setups',
      'Symmetric client portals and interactive telemetry',
      'Comprehensive productivity loops supporting growth'
    ],
    metrics: [
      { label: 'Task Automation Index', value: '45% Task Reduction' },
      { label: 'Cloud Integration Security', value: 'FIPS 140-3 Standard' },
      { label: 'Peak Data Concurrency', value: '99.99% Guaranteed' }
    ]
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Principal Daniel Afia Afia',
    role: 'Principal',
    institution: 'Oakwood Academy',
    quote: 'SederX has completely revitalized our day-to-day administrative workflow. Student grade tracking is instant, and direct text notifications to parents have reduced administrative call volumes by over 80%. Our teachers can finally focus purely on teaching.',
    avatarSeed: 'charles'
  },
  {
    id: 't2',
    author: 'Genevieve Okoro',
    role: 'Chief Technical Officer',
    institution: 'EdVance Educational Group',
    quote: 'Aloine Technologies is a rare partner. They do not just write code; they design solutions. SederX has transformed our regional administration, delivering flawless student data coordination and direct parent portals to over 12,000 active families.',
    avatarSeed: 'genevieve'
  }
];

export default function SolutionDetails() {
  const [selectedId, setSelectedId] = useState<string>('solution-schools');
  
  // Interactive administrator savings calculator states
  const [studentCount, setStudentCount] = useState<number>(450);
  const [gradeChecksPerTerm, setGradeChecksPerTerm] = useState<number>(6);
  const [hasSmsAddon, setHasSmsAddon] = useState<boolean>(true);

  const activeSolution = SOLUTIONS.find(s => s.id === selectedId) || SOLUTIONS[0];

  // Dynamic savings calculations
  const calculateAdminHoursSaved = () => {
    // 1.5 hours saved per student per term on paperwork
    const baseHours = (studentCount * 1.5 * (gradeChecksPerTerm / 3));
    return Math.round(baseHours);
  };

  const calculateMoneySaved = () => {
    // Base ₦18,000 savings per user in paper printing of report sheets, ledgers, physical storage, and manual tracking
    // Rising to ₦30,000 with unified automated SMS integration reducing physical call/dispatch fees
    const multiplier = hasSmsAddon ? 30000 : 18000;
    return (studentCount * multiplier).toLocaleString('en-NG');
  };

  const calculateParentCallsReduced = () => {
    // SMS broadcast cuts parent inquiry calls by ~75%
    return hasSmsAddon ? '78% Call Drop' : '40% Call Drop';
  };

  return (
    <div className="relative w-full text-brand-teal py-4" id="aloine-solutions-hub">
      {/* Visual Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#26A69A] font-bold block mb-2">
            TAILORED INDUSTRY DOMAINS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light italic tracking-tight text-brand-teal">
            Solutions <span className="font-bold not-italic">That Empower</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-700 font-sans font-normal leading-relaxed">
          Aloine architectures scale beautifully. We design purpose-built systems optimized around your core operations, with clear metrics demonstrating measurable day-to-day impact.
        </p>
      </div>

      {/* Selector Side and Details side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Selector Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <p className="text-xs font-mono text-[#004D40]/60 uppercase tracking-widest px-1 mb-1 font-bold">
            Select Your Solution Target:
          </p>
          
          {SOLUTIONS.map((sol) => {
            const isSelected = sol.id === selectedId;
            const IconComp = sol.icon;
            return (
              <div
                key={sol.id}
                onClick={() => setSelectedId(sol.id)}
                className="w-full text-left cursor-pointer"
              >
                <ThreeDCard
                  className={`border transition-all duration-300 ${
                    isSelected
                      ? 'border-[#004D40] bg-[#004D40]/5 relative shadow-sm'
                      : 'border-[#004D40]/15 bg-white/60 hover:border-[#004D40]/30 hover:bg-white'
                  }`}
                  glowColor={isSelected ? 'teal' : 'white'}
                >
                  <div className="p-5 flex items-start gap-4">
                    {isSelected && (
                      <span className="absolute top-4 right-4 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#26A69A] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#26A69A]"></span>
                      </span>
                    )}

                    <div className={`p-3 rounded-lg ${
                      isSelected ? 'bg-[#26A69A]/10 text-[#26A69A]' : 'bg-slate-200/50 text-slate-500'
                    }`}>
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <h3 className={`font-sans font-semibold text-base ${isSelected ? 'text-brand-teal' : 'text-slate-800'}`}>
                        {sol.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {sol.subtitle}
                      </p>
                    </div>

                    <ChevronRight className={`w-5 h-5 self-center transition-transform ${
                      isSelected ? 'text-[#26A69A] translate-x-1' : 'text-slate-400'
                    }`} />
                  </div>
                </ThreeDCard>
              </div>
            );
          })}

          {/* TESTIMONIALS (Embedded elegantly in solution hub) */}
          <div className="mt-6 border-t border-[#004D40]/10 pt-6">
            <p className="text-xs font-mono text-[#004D40]/60 uppercase tracking-widest px-1 mb-4 font-bold">
              Success Testimonials
            </p>
            <div className="space-y-4">
              {TESTIMONIALS.map((t) => (
                <div 
                  key={t.id} 
                  className="bg-white border border-[#004D40]/10 rounded-2xl p-5 shadow-xs relative"
                >
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-[#26A69A]/15 pointer-events-none" />
                  <p className="text-xs text-slate-600 leading-relaxed italic pr-6">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-[#004D40] text-teal-100 flex items-center justify-center font-bold text-xs uppercase">
                      {t.author.charAt(10) || t.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-teal">{t.author}</p>
                      <p className="text-[10px] text-[#26A69A] font-medium font-mono">{t.role} — {t.institution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Feature Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-[#004D40]/5 border border-[#004D40]/15 rounded-3xl p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden h-full shadow-sm"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#26A69A]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#004D40]/10 pb-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-mono tracking-widest text-[#26A69A] uppercase bg-[#26A69A]/10 px-2.5 py-0.5 rounded-full font-bold">
                      {activeSolution.audience.toUpperCase()} DESIGN PRINCIPLES
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-sans font-extrabold text-brand-teal tracking-tight mt-1">
                    {activeSolution.title}
                  </h3>
                  <p className="text-xs text-[#004D40]/60 mt-0.5 font-mono font-bold">
                    {activeSolution.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-700 font-sans leading-relaxed mb-6">
                {activeSolution.description}
              </p>

              {/* Bullet checklist */}
              <div className="mb-6 space-y-2.5">
                {activeSolution.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 bg-white/70 p-3 rounded-xl border border-[#004D40]/10 shadow-3xs">
                    <CheckCircle className="w-4 h-4 text-[#26A69A] shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Dynamic counters card */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {activeSolution.metrics.map((metric, i) => (
                  <div key={i} className="bg-white/85 border border-[#004D40]/10 p-3.5 rounded-2xl text-center shadow-3xs">
                    <span className="text-[8px] uppercase font-mono tracking-wider text-slate-500 block mb-1 font-bold">{metric.label}</span>
                    <p className="text-xs font-mono font-extrabold text-brand-teal">{metric.value}</p>
                  </div>
                ))}
              </div>

              {/* INTERACTIVE WORKLOAD & OUTCOME SIMULATOR PANEL */}
              <div className="bg-white border border-[#004D40]/15 rounded-2xl p-5 relative overflow-hidden shadow-xs">
                
                {/* Simulator Header */}
                <div className="flex items-center justify-between border-b border-[#004D40]/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-[#26A69A]" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-teal">
                      Operational Savings Calculator
                    </span>
                  </div>
                  <span className="text-[9px] uppercase font-mono text-[#004D40]/60 font-bold">
                    Interactive Planner
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                  
                  {/* Controls Column */}
                  <div className="md:col-span-3 flex flex-col gap-4">
                    
                    {/* Size calculation */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1.5 text-slate-600 font-medium">
                        <span>EST. STUDENT / USER CAPACITY:</span>
                        <span className="text-[#26A69A] font-bold">{studentCount} Members</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="2000" 
                        step="50"
                        value={studentCount}
                        onChange={(e) => setStudentCount(Number(e.target.value))}
                        className="w-full h-1 bg-[#004D40]/10 rounded-lg appearance-none cursor-pointer accent-[#26A69A]"
                      />
                    </div>

                    {/* Operational burden checks */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1.5 text-slate-600 font-medium">
                        <span>ACADEMIC REPORT INTERVALS:</span>
                        <span className="text-[#26A69A] font-bold">{gradeChecksPerTerm} Checks / Year</span>
                      </div>
                      <input 
                        type="range" 
                        min="2" 
                        max="12" 
                        step="1"
                        value={gradeChecksPerTerm}
                        onChange={(e) => setGradeChecksPerTerm(Number(e.target.value))}
                        className="w-full h-1 bg-[#004D40]/10 rounded-lg appearance-none cursor-pointer accent-[#26A69A]"
                      />
                    </div>

                    {/* Checkbox SMS toggle */}
                    <div className="flex items-center justify-between bg-[#004D40]/5 p-2.5 rounded-xl border border-[#004D40]/10">
                      <div>
                        <p className="text-[11px] font-sans font-bold text-brand-teal">INTEGRATE UNIFIED SMS MODULE</p>
                        <p className="text-[9px] text-[#004D40]/60">Instantly alerts parents on absentees, grades & events</p>
                      </div>
                      <button
                        onClick={() => setHasSmsAddon(!hasSmsAddon)}
                        className={`w-10 h-5.5 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                          hasSmsAddon ? 'bg-[#26A69A]' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-sm transform transition-transform duration-300 ${
                          hasSmsAddon ? 'translate-x-4.5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                  </div>

                  {/* Calculations output right */}
                  <div className="md:col-span-2 h-full bg-[#004D40]/5 border border-[#004D40]/10 rounded-xl p-4 flex flex-col justify-between gap-4 font-mono text-xs">
                    
                    <div className="h-14 relative w-full overflow-hidden border-b border-[#004D40]/10 flex flex-col justify-center">
                      <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest font-mono">Simulated Impact Deck</span>
                      <span className="text-xl font-extrabold text-[#004D40] font-sans mt-0.5 leading-none">Aloine SederX</span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10.5px] text-slate-600">
                        <span>ADMIN HOURS RECLAIMED:</span>
                        <span className="text-brand-teal font-extrabold">{calculateAdminHoursSaved()} Hrs / Yr</span>
                      </div>
                      <div className="flex justify-between items-center text-[10.5px] text-slate-600">
                        <span>EST. YEARLY SAVINGS:</span>
                        <span className="text-brand-teal font-extrabold">₦{calculateMoneySaved()} NGN</span>
                      </div>
                      <div className="flex justify-between items-center text-[10.5px] text-slate-600">
                        <span>INBOUND CALL PRESSURE:</span>
                        <span className="text-[#26A69A] font-extrabold">{calculateParentCallsReduced()}</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
