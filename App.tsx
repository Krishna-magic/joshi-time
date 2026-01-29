
// ##########################################################################
// # दिनेश जी, अगर आपको भविष्य में कोई नया बटन, पेमेंट लिंक या रजिस्ट्रेशन फॉर्म जोड़ना हो, 
// # तो इस फाइल में "FUTURE_LINK_HERE" लिखकर सर्च (Ctrl+F) करें।
// # वहां आप अपना लिंक आसानी से बदल सकते हैं। 
// ##########################################################################

import React, { useState, useEffect } from 'react';
import { TimeTheme } from './types';
import { COURSES, STATS } from './constants';
import { Clock, MapPin, Phone, Award, Users, BookOpen, MessageCircle, ArrowRight, Star, Sun, Moon, Sunrise, Sunset, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [theme, setTheme] = useState<TimeTheme>(TimeTheme.NIGHT);
  const [time, setTime] = useState(new Date());
  const [counters, setCounters] = useState(STATS.map(() => 0));

  // # समय के अनुसार थीम और अभिवादन बदलने वाला लॉजिक
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);
      const hours = now.getHours();
      
      if (hours >= 5 && hours < 12) setTheme(TimeTheme.MORNING);
      else if (hours >= 12 && hours < 17) setTheme(TimeTheme.AFTERNOON);
      else if (hours >= 17 && hours < 21) setTheme(TimeTheme.EVENING);
      else setTheme(TimeTheme.NIGHT);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // # नंबरों को धीरे-धीरे बढ़ते हुए दिखाने वाला एनिमेशन
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervals = STATS.map((stat, index) => {
      return setInterval(() => {
        setCounters((prev) => {
          const newCounters = [...prev];
          const increment = stat.target / steps;
          if (newCounters[index] < stat.target) {
            newCounters[index] = Math.min(stat.target, newCounters[index] + increment);
          }
          return newCounters;
        });
      }, duration / steps);
    });
    return () => intervals.forEach(clearInterval);
  }, []);

  const getThemeConfig = () => {
    switch (theme) {
      case TimeTheme.MORNING:
        return {
          bg: 'from-orange-600 via-amber-500 to-yellow-200',
          icon: <Sunrise className="w-8 h-8 text-yellow-300" />,
          greeting: 'शुभ प्रभात!',
          subGreeting: 'ज्ञान के सूर्योदय के साथ अपना भविष्य संवारें।'
        };
      case TimeTheme.AFTERNOON:
        return {
          bg: 'from-sky-600 via-blue-500 to-cyan-300',
          icon: <Sun className="w-8 h-8 text-yellow-400" />,
          greeting: 'नमस्ते!',
          subGreeting: 'मेहनत और लगन ही सफलता की असली कुंजी है।'
        };
      case TimeTheme.EVENING:
        return {
          bg: 'from-indigo-900 via-purple-800 to-pink-600',
          icon: <Sunset className="w-8 h-8 text-orange-400" />,
          greeting: 'शुभ संध्या!',
          subGreeting: 'आज का सीखा हुआ हुनर ही कल की पहचान बनेगा।'
        };
      case TimeTheme.NIGHT:
      default:
        return {
          bg: 'from-slate-950 via-blue-950 to-black',
          icon: <Moon className="w-8 h-8 text-blue-300" />,
          greeting: 'शुभ रात्रि!',
          subGreeting: 'सपनों को साकार करने के लिए डिजिटल बनना जरूरी है।'
        };
    }
  };

  const config = getThemeConfig();

  // # समय को AM/PM फॉर्मेट में दिखाने वाला फंक्शन
  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strTime = hours + ':' + (minutes < 10 ? '0' + minutes : minutes) + ' ' + ampm;
    return strTime;
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 bg-gradient-to-br ${config.bg} relative overflow-hidden text-white font-['Noto_Sans_Devanagari']`}>
      
      {/* # मैट्रिक्स एनिमेशन वाली लेयर */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-[200%] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px] animate-matrix"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-48 max-w-7xl mx-auto">
        
        {/* # ऊपर का ग्रीटिंग और टाइम कार्ड */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between mb-20 gap-8 animate-float">
          <div className={`p-8 rounded-[40px] bg-white/10 border border-white/10 backdrop-blur-2xl flex items-center gap-6 shadow-2xl`}>
            <div className="p-4 bg-white/10 rounded-3xl">
              {config.icon}
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-1">{config.greeting}</h2>
              <p className="text-lg opacity-80 font-medium">{config.subGreeting}</p>
            </div>
          </div>
          
          <div className={`p-8 rounded-[40px] bg-white/10 border border-white/10 backdrop-blur-2xl text-center shadow-2xl min-w-[240px]`}>
            <p className="text-xs uppercase font-black tracking-[0.3em] opacity-50 mb-2">अभी का समय</p>
            <div className="orbitron text-5xl font-black">{formatTime(time)}</div>
            <p className="text-sm mt-2 font-bold text-cyan-400">
              {time.toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>

        {/* # मुख्य ब्रांडिंग (JOSHI COMPUTER) */}
        <div className="text-center mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 font-black text-sm tracking-widest uppercase mb-4">
            <Star className="w-4 h-4 fill-current" /> ISO 9001:2015 प्रमाणित <Star className="w-4 h-4 fill-current" />
          </div>
          <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-none">
            JOSHI <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-2xl">COMPUTER</span>
          </h1>
          <p className="text-3xl md:text-6xl font-bold opacity-90">एजुकेशन सेंटर, गोहद</p>
          
          <div className="pt-10 flex flex-wrap justify-center gap-10">
            <div className="flex items-center gap-3">
              <Award className="text-yellow-400 w-8 h-8" />
              <div className="text-left">
                <p className="text-[10px] uppercase font-black opacity-40">संचालक</p>
                <p className="text-xl font-black">दिनेश कुमार जोशी</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-green-400 w-8 h-8" />
              <div className="text-left">
                <p className="text-[10px] uppercase font-black opacity-40">स्थान</p>
                <p className="text-xl font-black">बाबा कपूर की गली, गोहद</p>
              </div>
            </div>
          </div>
        </div>

        {/* # कोर्सेज की जानकारी */}
        <div className="w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">हमारे <span className="text-cyan-400">विशेष कोर्सेज</span></h2>
            <p className="text-xl opacity-60">कोर्स की पूरी जानकारी नीचे दी गई है</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <div key={course.id} className={`group p-10 rounded-[50px] border border-white/5 bg-white/5 hover:border-cyan-500/50 transition-all duration-500 relative overflow-hidden shadow-xl`}>
                <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">{course.icon}</div>
                <h3 className="text-3xl font-black mb-4 group-hover:text-cyan-400 transition-colors">{course.title}</h3>
                <p className="text-lg opacity-70 leading-relaxed mb-8">{course.details}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="px-5 py-2 rounded-2xl bg-white/10 text-sm font-bold tracking-widest">{course.duration}</span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-30 group-hover:opacity-100 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ################################################################## */}
        {/* # FUTURE_ACTION_ZONE: भविष्य में यहाँ पेमेंट या अप्लाई बटन लगायें # */}
        {/* ################################################################## */}
        <div className="w-full max-w-4xl p-12 rounded-[60px] bg-gradient-to-r from-blue-600/40 to-cyan-600/40 border border-white/20 backdrop-blur-3xl text-center mb-32 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h2 className="text-4xl font-black mb-6">नया सत्र शुरू हो चुका है!</h2>
          <p className="text-xl opacity-80 mb-10 font-medium">गोहद के नंबर 1 कंप्यूटर सेंटर से जुड़ने के लिए नीचे दिए गए बटन पर क्लिक करें।</p>
          
          {/* # FUTURE_LINK_HERE: नीचे href="#" की जगह अपना लिंक डालें, जैसे https://form.link */}
          <a 
            href="#" 
            className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-[25px] font-black text-xl hover:bg-cyan-400 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            अभी रजिस्ट्रेशन करें <ExternalLink className="w-6 h-6" />
          </a>
          <p className="mt-4 text-sm opacity-50 italic"># लिंक एक्टिवेट करने के लिए कोड में href को बदलें</p>
        </div>

        {/* # आंकड़े (Stats) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 p-16 rounded-[60px] bg-black/40 border border-white/10 backdrop-blur-3xl mb-32">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="orbitron text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-2">
                {Math.floor(counters[idx])}{stat.suffix}
              </div>
              <p className="text-sm font-black uppercase tracking-[0.5em] opacity-40">{stat.label}</p>
            </div>
          ))}
        </div>

      </main>

      {/* # नीचे का संपर्क बार */}
      <footer className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
        <div className="bg-black/80 border border-white/10 backdrop-blur-3xl rounded-[35px] p-6 flex flex-col md:flex-row items-center justify-between gap-6 px-12 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-500/20 rounded-2xl">
              <Phone className="text-cyan-400 w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">संपर्क करें</p>
              <p className="text-xl font-black">+91 99261 27862</p>
            </div>
          </div>

          <p className="text-xs font-bold opacity-30 uppercase tracking-[0.8em] hidden md:block">JCE GOHAD PREMIUM</p>

          <a 
            href="https://wa.me/919926127862" 
            target="_blank"
            className="flex items-center gap-3 bg-green-500 hover:bg-green-600 px-8 py-3 rounded-2xl font-black transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp करें
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
