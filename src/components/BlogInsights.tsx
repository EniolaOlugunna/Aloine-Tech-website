import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  BookOpen, 
  ArrowRight, 
  HelpCircle, 
  Search, 
  Sparkles, 
  Bookmark, 
  Share2, 
  Heart,
  ChevronLeft
} from 'lucide-react';
import { BlogPost } from '../types';

const ARTICLES: BlogPost[] = [
  {
    id: 'art-1',
    title: 'The Digital Classroom: Empowering Localized School Boards',
    category: 'EdTech',
    date: 'May 28, 2026',
    readTime: '6 min read',
    summary: 'How modern cloud-synced parent communications and real-time grades tracker modules reduce administrative friction and enrich student-teacher connections.',
    content: `
### Redefining the Administrative Ecosystem

Educational institutions are currently experiencing an unprecedented administrative overload. Teachers report spending upwards of 35% of their working hours on grading registers, check-in sheets, event schedules, and coordinating newsletters, rather than active pedagogy. 

To bridge this operational debt, modern digital platforms must evolve beyond legacy spreadsheet designs into complete, self-healing operating cores. This is why we engineered **SederX**.

#### The Core Pillars of Digital Transformation

1. **Orderly Attendance:** Standard school check-ins are prone to error in manual books. Replacing these with automated click-to-sync directories gives administrators an absolute, live diagnostic view of safety and presence data.
2. **Dynamic Grade Ledger:** Academic insights shouldn't wait for late semester reports. Continuous grade calculations allow immediate safety nets for children falling below grade margins.
3. **Automated SMS Broadcaster:** Legacy emails consistently yield less than 15% read rates. Direct, instant SMS broadcasts to parents regarding grades, general safety updates, and dues recovery yield over 98% prompt awareness.

Ultimately, when a school adopts intelligent system structures, they reclaim valuable teaching hours. We build, you thrive.
`
  },
  {
    id: 'art-2',
    title: '5 Productivity Hacks for Academic & Institutional Teams',
    category: 'Productivity Tips',
    date: 'May 12, 2026',
    readTime: '4 min read',
    summary: 'Discover administrative workflows that save school boards and business management teams up to 15 hours of manual report compiling every single week.',
    content: `
### Breaking the Administrative Bottleneck

Whether managing a regional school district or executing projects in a tech company, internal productivity thrives when systemic friction is removed. Here are five practical, immediate operational changes you can implement:

#### 1. Batch Parent Communications
Stop drafting individual circular emails for every minor update. Schedule a centralized, direct SMS highlight once per week. It gathers student highlights, reminders, and class grade metrics in one single structured message.

#### 2. Establish "Zero-Trust" Central Directories
Centralize student and client profiles in one secure cloud base rather than fragmented spreadsheets across separate school staff laptops. This prevents data rot and maintains compliance standard protocols.

#### 3. Standardize Automation Triggers
If a student is late more than three times, SederX automatically alerts parent devices via an integrated SMS webhook. This removes the manual investigation loop.

#### 4. Recalculate Performance Metrics Continuously
Instead of manual end-of-term calculations, let SederX recalculate class and grade GPAs instantly side-channel. 

#### 5. Prioritize Clear Touchpoints
Cut down on lengthy weekly operational meetings. A clean visual telemetry dashboard displays total enrollment, daily check-in states, and average student grades in one single screen.
`
  },
  {
    id: 'art-3',
    title: 'Aloine Update: Why SederX is Gaining Global Momentum',
    category: 'Aloine Updates',
    date: 'April 30, 2026',
    readTime: '3 min read',
    summary: 'Aloine is proudly celebrating our first year of deploying SederX to schools across three continents, accelerating custom technology with tangible social impact.',
    content: `
### Connecting Innovation with Social Impact

When we launched Aloine Technologies, we set out with a simple, powerful philosophy: "Alo" represents connection, "ine" represents innovation. We believe true innovation occurs at the intersection of technology and tangible, local impact.

Our flagship product, **SederX**, has now officially completed over 5,000 daily check-ins across multiple school boards.

#### What’s New in Our Latest Version:
- **High-Velocity Cloud Sync:** Our database clusters now sync securely across endpoints.
- **Improved parent portals:** A clean mobile-first layout designed to load on low-bandwidth rural networks.
- **Extended SMS broadcasting APIs:** Deployed in Switzerland, Singapore, and California with sub-second text delivery speeds.

By continuing to prioritize modular systems with a friendly, high-contrast visual design, Aloine is ensuring that smart educational tools are comfortable and approachable for users of all technical experience levels.
`
  }
];

export default function BlogInsights() {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [filterTag, setFilterTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeArticle = ARTICLES.find(a => a.id === selectedArticleId);

  const categories = ['All', 'EdTech', 'Productivity Tips', 'Aloine Updates'];

  const filteredArticles = ARTICLES.filter(art => {
    const matchesCategory = filterTag === 'All' || art.category === filterTag;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full text-brand-teal py-4" id="aloine-blog">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#26A69A] inline-flex items-center gap-2 px-3 py-1 bg-[#26A69A]/10 rounded-full mb-3 font-bold">
            <BookOpen className="w-3.5 h-3.5" /> RECENT INSIGHTS & UPDATES
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light italic tracking-tight text-brand-teal">
            The Aloine <span className="font-bold not-italic">Blog & Journal</span>
          </h2>
          <p className="text-sm text-slate-700 mt-2 max-w-xl mx-auto font-sans leading-relaxed">
            Stay updated with educational technology trends, administrative productivity guidelines, and major system feature updates directly from our development teams.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!selectedArticleId ? (
            <motion.div
              key="article-grid-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Search & Filter deck */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-[#004D40]/10 p-4 rounded-2xl shadow-3xs">
                
                {/* Search Bar */}
                <div className="relative w-full sm:w-80">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[#26A69A]">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search journal articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-[#004D40]/15 rounded-xl pl-9 pr-4 py-2 text-xs text-brand-teal focus:outline-none focus:border-[#26A69A] transition-colors"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilterTag(cat)}
                      className={`px-3 py-1.5 rounded-xl text-[10.5px] font-bold transition-all cursor-pointer ${
                        filterTag === cat
                          ? 'bg-[#004D40] text-white'
                          : 'bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredArticles.length === 0 ? (
                  <div className="col-span-3 text-center py-12 bg-[#004D40]/5 rounded-2xl border border-dashed border-[#004D40]/15">
                    <HelpCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm font-bold text-brand-teal font-sans">No matching articles found</p>
                    <p className="text-xs text-slate-500 mt-1">Try resetting your filter tab or search string.</p>
                  </div>
                ) : (
                  filteredArticles.map((article) => (
                    <motion.div
                      layout
                      key={article.id}
                      className="bg-white border border-[#004D40]/15 rounded-2xl p-6 flex flex-col justify-between hover:border-[#004D40]/35 transition-all shadow-sm hover:shadow-md"
                    >
                      <div>
                        {/* Tag & Read time line */}
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#26A69A] mb-4.5 uppercase">
                          <span className="bg-[#26A69A]/10 px-2.5 py-1 rounded-full">{article.category}</span>
                          <span className="text-slate-500 flex items-center gap-1 font-sans">
                            <Clock className="w-3 h-3 text-[#26A69A]" /> {article.readTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold text-brand-teal tracking-tight hover:text-[#26A69A] transition-colors cursor-pointer" onClick={() => setSelectedArticleId(article.id)}>
                          {article.title}
                        </h3>

                        {/* Date */}
                        <p className="text-[10px] font-mono text-slate-600 mt-1 font-bold">{article.date}</p>

                        {/* Summary */}
                        <p className="text-xs text-slate-600 mt-3.5 leading-relaxed font-sans line-clamp-3">
                          {article.summary}
                        </p>
                      </div>

                      {/* Action CTA */}
                      <button
                        onClick={() => setSelectedArticleId(article.id)}
                        className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#26A69A] hover:text-[#004D40] transition-colors focus:outline-none text-left cursor-pointer"
                      >
                        Read Full Article
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          ) : (
            /* Single Article View */
            <motion.div
              key="article-detail-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-10 shadow-md max-w-3xl mx-auto"
            >
              {/* Back to feed anchor */}
              <button
                onClick={() => setSelectedArticleId(null)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#26A69A] hover:text-[#004D40] mb-8 cursor-pointer focus:outline-none"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Journal Feed
              </button>

              {/* Tag and meta header */}
              <div className="flex items-center gap-3 text-[10px] uppercase font-mono tracking-wider font-bold mb-4 text-[#26A69A]">
                <span className="bg-[#26A69A]/10 px-3 py-1 rounded-full">{activeArticle?.category}</span>
                <span className="text-slate-500 font-sans">• {activeArticle?.date}</span>
                <span className="text-slate-500 font-sans">• {activeArticle?.readTime}</span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-teal tracking-tight leading-tight mb-6">
                {activeArticle?.title}
              </h1>

              {/* Dynamic decorative author ribbon */}
              <div className="flex items-center gap-3 border-y border-slate-100 py-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-[#004D40] text-teal-100 flex items-center justify-center font-extrabold text-sm select-none">
                  A
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-teal">Aloine Engineering Division</p>
                  <p className="text-[10px] text-slate-500 font-medium">Published by Editorial Board & Advisors</p>
                </div>
                
                {/* Social Share Indicators */}
                <div className="ml-auto flex items-center gap-2">
                  <button className="p-2 rounded-xl bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal transition-all flex items-center justify-center" title="Save Bookmark">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-xl bg-[#004D40]/5 hover:bg-[#004D40]/10 text-brand-teal transition-all flex items-center justify-center" title="Like Article">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Article Content Body formatted neatly */}
              <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
                {activeArticle?.content.split('\n\n').map((block, bi) => {
                  const trimmed = block.trim();
                  if (!trimmed) return null;
                  
                  if (trimmed.startsWith('###')) {
                    return (
                      <h3 key={bi} className="text-xl font-bold font-sans text-brand-teal pt-4 pb-1 border-b border-slate-100">
                        {trimmed.replace(/###\s*/g, '')}
                      </h3>
                    );
                  }
                  if (trimmed.startsWith('####')) {
                    return (
                      <h4 key={bi} className="text-base font-bold font-sans text-[#004D40] pt-2">
                        {trimmed.replace(/####\s*/g, '')}
                      </h4>
                    );
                  }
                  if (trimmed.match(/^\d+\.\s*/)) {
                    // Ordered keylists
                    const lines = trimmed.split('\n');
                    return (
                      <div key={bi} className="space-y-2 mt-2 pl-1 select-none">
                        {lines.map((ln, lni) => (
                          <div key={lni} className="flex items-start gap-2 text-slate-700">
                            <span className="text-[#26A69A] font-bold select-none">{ln.match(/^\d+\./)?.[0] || '•'}</span>
                            <span>{ln.replace(/^\d+\.\s*/, '')}</span>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return <p key={bi} className="font-sans leading-relaxed text-slate-600 font-medium">{trimmed}</p>;
                })}
              </div>

              {/* Back at the bottom */}
              <div className="pt-8 mt-10 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => setSelectedArticleId(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-[#26A69A] hover:text-[#004D40] cursor-pointer focus:outline-none"
                >
                  <ChevronLeft className="w-4 h-4" /> Back to Journal Feed
                </button>
                <span className="text-[10px] font-mono text-slate-500 font-bold uppercase select-none">ARTICLE COMPLETED</span>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
