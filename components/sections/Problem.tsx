"use client";

import { motion } from "framer-motion";
import { Link2Off, MessageSquareWarning, Timer, Zap, Sparkles, Network } from "lucide-react";
import { cn } from "@/lib/utils";

// Noise Texture for Premium Feel
const Noise = () => (
  <div
    className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay pointer-events-none"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}
  ></div>
);

const problems = [
  {
    title: "A website that looks fine, converts nothing.",
    description: "Templates and DIY builders get you online, not customers. Visitors land, don't see a clear next step, and quietly go to a competitor with a clearer pitch.",
    icon: Link2Off,
    className: "md:col-span-1",
    visual: (
      <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
        
        {/* Animated Grid Background */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
        />

        <div className="relative w-full h-full flex items-center justify-center">
          {/* SVG Connection Lines */}
          <svg className="absolute w-full h-full left-0 top-0 pointer-events-none">
            <motion.path 
              d="M 50% 50% Q 25% 25% 20% 40%" 
              stroke="url(#red-grad)" 
              strokeWidth="2" 
              fill="none" 
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.path 
              d="M 50% 50% Q 75% 25% 80% 40%" 
              stroke="url(#red-grad)" 
              strokeWidth="2" 
              fill="none" 
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <defs>
              <linearGradient id="red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Core Error Hub */}
          <motion.div 
            className="w-24 h-24 bg-red-500/10 backdrop-blur-md rounded-2xl border border-red-500/30 flex items-center justify-center z-10 shadow-[0_0_40px_-10px_rgba(239,68,68,0.3)]"
            animate={{ boxShadow: ["0 0 40px -10px rgba(239,68,68,0.3)", "0 0 60px -10px rgba(239,68,68,0.6)", "0 0 40px -10px rgba(239,68,68,0.3)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Link2Off className="w-10 h-10 text-red-500" />
          </motion.div>

          {/* Floating UI Cards */}
          <motion.div
            className="absolute left-[15%] top-[30%] w-32 h-20 bg-neutral-900/80 backdrop-blur-sm rounded-xl border border-neutral-800 p-3 shadow-2xl flex flex-col gap-2"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-6 h-6 rounded-md bg-neutral-800" />
            <div className="w-3/4 h-2 rounded-full bg-neutral-800" />
            <div className="w-1/2 h-2 rounded-full bg-neutral-800" />
          </motion.div>

          <motion.div
            className="absolute right-[15%] top-[30%] w-32 h-20 bg-neutral-900/80 backdrop-blur-sm rounded-xl border border-neutral-800 p-3 shadow-2xl flex flex-col gap-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center">
              <Zap className="w-3 h-3 text-blue-500" />
            </div>
            <div className="w-3/4 h-2 rounded-full bg-neutral-800" />
            <div className="w-1/2 h-2 rounded-full bg-neutral-800" />
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    title: "You're the automation.",
    description: "Every lead follow-up, every reminder, every 'let me get back to you' runs through your head or a spreadsheet. Without AI handling the busywork, growth just means more manual work for you.",
    icon: Timer,
    className: "md:col-span-1",
    visual: (
      <div className="absolute inset-0 flex items-end justify-center bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent z-10" />
        <div className="flex flex-col gap-3 w-full px-8 pb-4 relative z-0">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="w-[85%] bg-neutral-900 border border-neutral-800 p-3 rounded-2xl rounded-tl-sm shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 1, 1, 0], y: [20, 0, -20, -40] }}
              transition={{ duration: 4, delay: i * 1.2, repeat: Infinity }}
            >
              <div className="w-full h-2 bg-neutral-800 rounded-full mb-2" />
              <div className="w-2/3 h-2 bg-neutral-800 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Your tools don't talk to each other.",
    description: "Website form here, inbox there, spreadsheet somewhere else. Nothing's connected, so leads fall through the cracks and you find out days later.",
    icon: Network,
    className: "md:col-span-1",
    visual: (
      <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]">
        <div className="relative flex items-center justify-center">
          {/* Glowing Rings */}
          <div className="absolute w-32 h-32 rounded-full border border-neutral-800" />
          <div className="absolute w-24 h-24 rounded-full border border-neutral-800" />
          
          <motion.div 
            className="w-32 h-32 absolute rounded-full border-2 border-transparent border-t-red-500/80 border-r-red-500/80"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
            style={{ filter: "drop-shadow(0 0 10px rgba(239,68,68,0.5))" }}
          />
          
          <div className="relative font-mono text-xl font-bold text-neutral-300 flex items-center">
            <span className="text-red-500 mr-1">!</span>
            <motion.span
               animate={{ opacity: [1, 0.5, 1] }}
               transition={{ duration: 1.5, repeat: Infinity }}
            >
              5.8s
            </motion.span>
          </div>
        </div>
      </div>
    ),
  },
];

export function Problem() {
  return (
    <section className="w-full bg-background py-24 border-y border-border relative overflow-hidden">
      {/* Premium Background Glow */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        
        <div className="flex flex-col space-y-4 mb-20 max-w-4xl mx-auto md:text-left text-center">
          <div>
            <div className="inline-flex items-center text-sm font-bold text-primary mb-4 tracking-widest uppercase">
              THE REALITY CHECK
            </div>
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
            The Growth Bottlenecks.
          </h2>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            You're doing the work of five people. Here's where your systems are quietly costing you deals.
          </p>
        </div>

        {/* Premium Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-[15px] bg-neutral-950 border border-white/5 flex flex-col hover:border-white/10 transition-colors shadow-2xl min-h-[350px]",
                problem.className
              )}
            >
              <Noise />
              
              {/* Visual Area with padding and inner rounded container */}
              <div className="relative w-full flex-1 min-h-[180px] p-2 md:p-4 pb-0 z-10">
                <div className="relative w-full h-full overflow-hidden rounded-[8px] bg-[#0a0a0a] border border-white/5 ring-1 ring-white/5 shadow-inner">
                  {problem.visual}
                  
                  {/* Inner shadow overlay */}
                  <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none" />
                </div>
              </div>
              
              {/* Content Area */}
              <div className="relative p-6 md:p-8 z-20 mt-auto bg-gradient-to-t from-neutral-950 via-neutral-950 to-transparent">
                <h3 className="text-2xl font-bold text-neutral-100 mb-2">{problem.title}</h3>
                <p className="text-neutral-400 leading-relaxed text-sm md:text-base">
                  {problem.description}
                </p>
              </div>

              {/* Decorative hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30" />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
