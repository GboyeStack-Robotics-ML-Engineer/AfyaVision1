import { motion } from 'motion/react';
import { ShieldAlert, Stethoscope, Activity, ArrowRight, HeartPulse, Globe2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LandingPageProps {
  onEnterApp: () => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">AfyaVision</span>
          </div>
          <Button onClick={onEnterApp} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 h-12 text-sm font-semibold shadow-lg shadow-blue-200 transition-all hover:scale-105">
            Launch App
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-16 md:pt-48 md:pb-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="max-w-2xl"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-8 border border-blue-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Outbreak Detection Active
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-8">
                The AI Shield for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Community Health
                </span>
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                Empowering frontline health workers with AI-driven symptom triage, malnutrition scanning, and real-time outbreak mapping in rural communities.
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                <Button onClick={onEnterApp} className="h-14 px-8 text-lg rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all hover:scale-105">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" className="h-14 px-8 text-lg rounded-full border-slate-300 hover:bg-slate-100 transition-all">
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Hero Visuals */}
            <motion.div 
              className="relative hidden lg:block h-[600px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-cyan-50 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-0 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 w-72"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-red-100 text-red-600 rounded-xl"><Activity className="h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold text-slate-900">Malnutrition Alert</h3>
                    <p className="text-xs text-slate-500">Just now • District A</p>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-3/4"></div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 right-0 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 w-80"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Globe2 className="h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold text-slate-900">Outbreak Detected</h3>
                    <p className="text-xs text-slate-500">Pneumonia Cluster</p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-700">
                      +1
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Health Tools</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything a community health volunteer needs to diagnose, track, and protect their village.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Stethoscope,
                title: "AI Symptom Triage",
                desc: "Instantly analyze symptoms to get likely diagnoses and actionable next steps for patients.",
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                icon: HeartPulse,
                title: "MUAC Malnutrition Scan",
                desc: "Use computer vision to detect Severe Acute Malnutrition from a simple smartphone photo.",
                color: "text-rose-600",
                bg: "bg-rose-50"
              },
              {
                icon: Lock,
                title: "Scam & Deepfake Shield",
                desc: "Verify suspicious audio messages to protect health funds from AI-generated scams.",
                color: "text-amber-600",
                bg: "bg-amber-50"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
