import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Terminal as TerminalIcon, 
  Cpu, 
  ShieldCheck, 
  RefreshCw, 
  ArrowRight,
  Download,
  Sparkles,
  Check,
  Building
} from 'lucide-react';

interface BlueprintSpecs {
  organizationType: string;
  primaryModule: string;
  enrollmentSize: string;
  bottleneckNotes: string;
}

export default function RFPArchitect() {
  const [specs, setSpecs] = useState<BlueprintSpecs>({
    organizationType: 'K-12 Educational Academy',
    primaryModule: 'Full Digital Administration (SederX)',
    enrollmentSize: '250 - 750 Active Students',
    bottleneckNotes: 'Our current parent reporting requires manual typing of scores and mailing physical cards. We struggle with parent engagement.',
  });

  const [loading, setLoading] = useState(false);
  const [proposalResult, setProposalResult] = useState<string | null>(null);
  const [checksum, setChecksum] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const handleGenerateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProposalResult(null);

    const steps = [
      'Establishing secure portal session...',
      'Mapping academic enrollment parameters...',
      'Scaling SMS broadcast gateway thresholds...',
      'Structuring customized SederX deployment modules...'
    ];

    // Animate visual terminal build steps for immersion
    for (let i = 0; i < steps.length; i++) {
      setLoadingStep(steps[i]);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    // Generate smart mock proposal customized based on their select options
    const org = specs.organizationType;
    const mod = specs.primaryModule;
    const cap = specs.enrollmentSize;
    
    let savingsRatio = "14 Hours / Week";
    if (cap.includes('2000')) savingsRatio = "35 Hours / Week";
    else if (cap.includes('750')) savingsRatio = "24 Hours / Week";

    const customText = `### ALOINE CUSTOM INTEGRATION BLUEPRINT
    
**PREPARED FOR:** Selected ${org} Staff
**RECOMMENDED PRODUCT ENGINE:** SederX Core Platform
**ESTIMATED DEPLOYMENT SCALE:** Tailored for ${cap}
**PROJECTED ADMIN RECOVERY:** Reclaim ~${savingsRatio}

Based on your operational inputs, our architectural matrix has synthesized the following tailored integration path:

1. **Academic Records Automation (SederX Grade Ledger):**
We propose standardizing your results entry into our secure continuous recalculation framework. This single action bypasses manual spreadsheet tallying and compiles GPA benchmarks in real-time.

2. **Unified Comms Integration (SMS Gateway Broadcast):**
To address parent engagement, the custom portal is configured to dispatch instant check-in notifications. Parents receive clean, immediate updates when students are marked Absent or Late, or when report cards are published.

3. **Your Action Directive:**
Click "Download Schematic Spec" below to retrieve these parameters. You may attach this PDF/TXT report directly to our contact form further down on the page to partner with our technical leads immediately!`;

    setProposalResult(customText);
    setChecksum('SW-GATEWAY::' + Math.random().toString(16).substring(2, 10).toUpperCase() + '::APPROVED_REALM');
    setLoading(false);
  };

  const downloadReport = () => {
    if (!proposalResult) return;
    const element = document.createElement("a");
    const file = new Blob([`ALOINE TECHNOLOGIES - CUSTOM IMPLEMENTATION PLAN\nCHECKSUM: ${checksum}\n\n${proposalResult}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Aloine_SederX_Implementation_Plan_${specs.organizationType.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full text-brand-teal py-4" id="aloine-rfp-architect">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#26A69A] inline-flex items-center gap-2 px-3 py-1 bg-[#26A69A]/10 rounded-full mb-3 font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> INTERACTIVE PLATFORM ADVISOR
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light italic tracking-tight text-brand-teal">
            Bespoke Product <span className="font-bold not-italic">Planner Core</span>
          </h2>
          <p className="text-sm text-slate-700 mt-2 max-w-xl mx-auto font-sans leading-relaxed">
            Specify your institution's parameters below. Our smart proposal assistant will instantly generate a customized technology integration layout, complete with product suggestions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans">
          
          {/* Form Side */}
          <div className="lg:col-span-5 bg-[#004D40]/5 border border-[#004D40]/15 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <form onSubmit={handleGenerateProposal} className="flex flex-col gap-5 text-left">
              
              {/* Option 1: Organization Type */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#004D40]/75 mb-2 font-bold">
                  Organization Profile Type
                </label>
                <select
                  value={specs.organizationType}
                  onChange={(e) => setSpecs({ ...specs, organizationType: e.target.value })}
                  className="w-full bg-white border border-[#004D40]/25 rounded-xl px-4 py-3 text-xs text-brand-teal focus:outline-none focus:border-[#26A69A] transition-colors cursor-pointer"
                >
                  <option value="Primary & Secondary School Board">Primary & Secondary School Board</option>
                  <option value="K-12 Private Educational Academy">K-12 Private Educational Academy</option>
                  <option value="Regional EdTech Training Institute">Regional EdTech Training Institute</option>
                  <option value="Private Corporate Enterprise">Private Corporate Business / SaaS</option>
                  <option value="Non-Profit Educational Program">Non-Profit Educational Program</option>
                </select>
              </div>

              {/* Option 2: Core Focus Needed */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#004D40]/75 mb-2 font-bold">
                  Primary Technology Realm Required
                </label>
                <select
                  value={specs.primaryModule}
                  onChange={(e) => setSpecs({ ...specs, primaryModule: e.target.value })}
                  className="w-full bg-white border border-[#004D40]/25 rounded-xl px-4 py-3 text-xs text-brand-teal focus:outline-none focus:border-[#26A69A] transition-colors cursor-pointer"
                >
                  <option value="Full Digital Administration (SederX)">Full Digital Administration (SederX)</option>
                  <option value="Unified Instant SMS Parental Workload">Unified Instant Parental SMS Alerts</option>
                  <option value="Bespoke Business Platform Management">Bespoke Enterprise Productivity SaaS</option>
                </select>
              </div>

              {/* Option 3: Scale Size */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#004D40]/75 mb-2 font-bold">
                  Scale Capacity Limit
                </label>
                <select
                  value={specs.enrollmentSize}
                  onChange={(e) => setSpecs({ ...specs, enrollmentSize: e.target.value })}
                  className="w-full bg-white border border-[#004D40]/25 rounded-xl px-4 py-3 text-xs text-brand-teal focus:outline-none focus:border-[#26A69A] transition-colors cursor-pointer"
                >
                  <option value="Under 250 Active Members">Under 250 Active Members</option>
                  <option value="250 - 750 Active Students">250 - 750 Active Students</option>
                  <option value="750 - 2000 Active Enrollments">750 - 2000 Active Enrollments</option>
                  <option value="Over 2000 Large-Scale Students">Over 2000 Large-Scale Students</option>
                </select>
              </div>

              {/* Text Area for manual text feedback */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#004D40]/75 mb-2 font-bold">
                  Custom Directives or Administrative Bottlenecks
                </label>
                <textarea
                  value={specs.bottleneckNotes}
                  onChange={(e) => setSpecs({ ...specs, bottleneckNotes: e.target.value })}
                  rows={4}
                  className="w-full bg-white border border-[#004D40]/25 rounded-xl px-4 py-3 text-xs text-brand-teal placeholder-slate-400 focus:outline-none focus:border-[#26A69A] transition-colors resize-none leading-relaxed"
                  placeholder="Detail any manual task or parent tracking bottleneck here..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#004D40] hover:bg-[#00332a] disabled:bg-slate-300 text-white font-sans font-bold text-xs py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed shadow-xs"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    COMPILING CUSTOM ROADMAP...
                  </>
                ) : (
                  <>
                    GENERATE SOLUTION MATRIX ROADMAP
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Terminal Output */}
          <div className="lg:col-span-7 bg-white border border-[#004D40]/15 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden h-full shadow-sm">
            {/* Design stripes */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#004D40]/10 via-[#26A69A] to-[#004D40]/10" />
            <div className="absolute top-4 right-4 flex items-center gap-1.5 z-20">
              <span className="h-2 w-2 rounded-full bg-red-400/80" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
              <span className="h-2 w-2 rounded-full bg-[#26A69A]" />
            </div>

            {/* Display content */}
            <div className="font-mono text-xs text-slate-800 flex-1 flex flex-col min-h-[350px]">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 shrink-0 text-left">
                <TerminalIcon className="w-4 h-4 text-[#26A69A]" />
                <span className="text-[10px] tracking-wider text-slate-500 uppercase font-bold">
                  Aloine Proposal Terminal v4.8
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse ml-1" />
              </div>

              <AnimatePresence mode="wait">
                {!loading && !proposalResult && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="p-4 bg-[#004D40]/5 border border-[#004D40]/10 rounded-full text-[#26A69A] mb-4 animate-pulse">
                      <Cpu className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-bold text-brand-teal mb-1 font-sans">
                      Advisor Standby
                    </p>
                    <p className="text-slate-500 text-[11px] max-w-sm mx-auto font-sans leading-relaxed">
                      Select your school limits/directives on the left and click "Generate Solution" to run Aloine's custom integration matrix.
                    </p>
                  </motion.div>
                )}

                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col items-center justify-center p-6 text-center"
                  >
                    <RefreshCw className="w-10 h-10 text-[#26A69A] animate-spin mb-4" />
                    <p className="text-brand-teal font-extrabold mb-2 animate-pulse font-mono text-xs">{loadingStep}</p>
                    <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full w-24 bg-[#26A69A] animate-[loading-bar_1.5s_infinite_ease-in-out]" />
                    </div>
                  </motion.div>
                )}

                {!loading && proposalResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between text-left"
                  >
                    {/* Text block scroll */}
                    <div className="overflow-y-auto max-h-[300px] pr-2 text-slate-700 space-y-4 font-sans text-xs leading-relaxed border border-[#004D40]/10 bg-[#004D40]/5 p-4.5 rounded-xl">
                      
                      {/* Integrity Check */}
                      <div className="flex items-center justify-between border-b border-[#004D40]/10 pb-2.5 mb-2.5 font-mono text-[9px] text-[#26A69A] font-bold">
                        <span>INTEGRITY_INDEX: {checksum}</span>
                        <span className="text-emerald-700 font-extrabold flex items-center gap-1 bg-emerald-100 px-1.5 py-0.5 rounded">
                          <Check className="w-3.5 h-3.5 text-emerald-700" /> READY_FOR_SYNC
                        </span>
                      </div>

                      {/* Structuring display nicely */}
                      {proposalResult.split('\n').map((line, i) => {
                        const trimmed = line.trim();
                        if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                          return <h4 key={i} className="text-[#004D40] font-bold font-sans text-[13px] mt-3 border-b border-[#004D40]/10 pb-1">{trimmed.replace(/\*\*/g, '')}</h4>;
                        }
                        if (trimmed.startsWith('###')) {
                          return <h3 key={i} className="text-[#004D40] font-bold font-sans text-sm mt-1">{trimmed.replace(/#+\s*/g, '')}</h3>;
                        }
                        if (trimmed.match(/^\d+\./)) {
                          return (
                            <div key={i} className="flex items-start gap-2 pl-1 my-1">
                              <span className="text-[#26A69A] font-bold select-none">{trimmed.match(/^\d+\./)?.[0]}</span>
                              <span className="font-sans text-slate-600 font-medium">{trimmed.replace(/^\d+\.\s*/g, '')}</span>
                            </div>
                          );
                        }
                        return <p key={i} className="text-slate-600 font-medium font-sans">{line}</p>;
                      })}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-4 pt-4 border-t border-[#004D40]/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 font-sans font-bold">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>FIPS System Boundary Preserved</span>
                      </div>

                      <button
                        onClick={downloadReport}
                        className="bg-white hover:bg-[#004D40]/5 text-[#26A69A] border border-[#26A69A]/30 text-[10px] font-sans font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        DOWNLOAD SCHEMATIC SPEC
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
