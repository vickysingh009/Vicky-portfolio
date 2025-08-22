import React, { useEffect, memo, useMemo, useState } from "react"
import { FileText, Code, ArrowUpRight, Sparkles, Heart, Star, Zap, Briefcase } from "lucide-react"
import Dp from "./MyImage.png"
// Floating particles component
const FloatingParticles = memo(() => {
  const particles = Array.from({ length: 20 }, (_, i) => (
    <div
      key={i}
      className={`absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60`}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${3 + Math.random() * 4}s`
      }}
    />
  ));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(particle => (
        <div key={particle.key} className="animate-float-random">
          {particle}
        </div>
      ))}
    </div>
  );
});

// Enhanced Header with glitch effect
const Header = memo(() => (
  <div className="text-center lg:mb-12 mb-6 px-[5%] relative">
    <div className="inline-block relative group">
      <h2 
        className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] relative z-10"
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        About Me
      </h2>
    </div>
    <div className="relative">
      <p 
        className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg sm:text-xl flex items-center justify-center gap-3 font-medium"
        data-aos="zoom-in-up"
        data-aos-duration="800"
      >
        <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Crafting Digital Experiences with AI Magic
        </span>
        <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
      </p>
      <div className="flex justify-center gap-4 mt-4">
        <Heart className="w-4 h-4 text-red-400 animate-bounce" style={{ animationDelay: '0s' }} />
        <Star className="w-4 h-4 text-yellow-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
        <Zap className="w-4 h-4 text-blue-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  </div>
));

// Enhanced Profile Image with more dynamic effects - HIDDEN ON MOBILE
const ProfileImage = memo(() => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePosition({ x: x * 20, y: y * 20 });
  };

  return (
    <div className="hidden lg:flex justify-end items-center sm:p-12 sm:py-0 sm:pb-0 p-0 py-2 pb-2">
      <div 
        className="relative group cursor-pointer" 
        data-aos="fade-up"
        data-aos-duration="1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
      >
        {/* Enhanced gradient backgrounds */}
        <div className="absolute -inset-8 opacity-30 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 rounded-full blur-3xl animate-spin-slower" />
          <div className="absolute inset-0 bg-gradient-to-l from-fuchsia-500 via-rose-500 to-pink-600 rounded-full blur-3xl animate-pulse-slow opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-cyan-500 to-teal-400 rounded-full blur-3xl animate-float opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-full blur-2xl animate-spin-reverse opacity-40" />
        </div>

        {/* Floating rings */}
        <div className="absolute -inset-4 opacity-50">
          <div className="absolute inset-0 border-2 border-purple-400/30 rounded-full animate-ping" />
          <div className="absolute inset-2 border-2 border-pink-400/30 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-4 border-2 border-blue-400/30 rounded-full animate-ping" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative">
          <div 
            className="w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-[0_0_60px_rgba(139,92,246,0.5)] transform transition-all duration-500 group-hover:scale-110"
            style={{
              transform: `perspective(1000px) rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg) scale(${1 + (Math.abs(mousePosition.x) + Math.abs(mousePosition.y)) * 0.01})`
            }}
          >
            {/* Enhanced border effects */}
            <div className="absolute inset-0 border-4 border-white/30 rounded-full z-20 transition-all duration-500 group-hover:border-purple-400/60" />
            <div className="absolute inset-2 border-2 border-purple-400/20 rounded-full z-20 transition-all duration-700 group-hover:border-pink-400/40" />
            
            {/* Dynamic overlay effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 z-10 transition-opacity duration-700 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/30 via-transparent to-pink-500/30 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <img
              src={Dp}
              alt="Vicky Singh - AI & ML Developer"
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
              loading="lazy"
            />

            {/* Advanced hover effects */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-purple-300/20 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000 delay-100" />
              <div className="absolute inset-0 rounded-full border-8 border-white/20 scale-0 group-hover:scale-100 transition-transform duration-700 animate-pulse-slow" />
              
              {/* Sparkle effects */}
              <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-twinkle" />
              <div className="absolute top-16 right-8 w-1 h-1 bg-purple-300 rounded-full opacity-0 group-hover:opacity-100 animate-twinkle" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-12 left-8 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-0 group-hover:opacity-100 animate-twinkle" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// Simple Experience Card Component
const SimpleExperienceCard = memo(({ years }) => (
  <div 
    className="relative group cursor-pointer"
    data-aos="fade-up"
    data-aos-duration="1000"
  >
    <div className="relative z-10 bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-purple-400/20 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/20 transition-all duration-300 group-hover:scale-110">
            <Briefcase className="w-6 h-6 text-purple-300" />
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-gray-200">
              Experience
            </h3>
            <p className="text-sm text-gray-400">
              Continuous learning & growth
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            {years}+
          </div>
          <div className="text-xs text-purple-300/70 font-medium uppercase tracking-wider">Years</div>
        </div>
      </div>
      
      {/* Subtle hover effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
    </div>
  </div>
));

const AboutPage = () => {
  // Calculate years of experience
  const YearExperience = useMemo(() => {
    const startDate = new Date("2021-11-06");
    const today = new Date();
    return today.getFullYear() - startDate.getFullYear() -
      (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);
  }, []);

  useEffect(() => {
    const initAOS = () => {
      if (typeof window !== 'undefined' && window.AOS) {
        window.AOS.init({
          once: false,
          duration: 1000,
          easing: 'ease-out-cubic'
        });
      }
    };

    initAOS();
    
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div
      className="min-h-screen pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm:mt-0 relative" 
      id="About"
    >
      <FloatingParticles />
      
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-16 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] block">
                Hi, I'm
              </span>
              <span 
                className="block mt-2 text-gray-100 relative"
                data-aos="fade-right"
                data-aos-duration="1300"
              >
                Vicky Singh
                <div className="absolute -bottom-2 left-0 lg:left-0 right-0 lg:right-auto h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </span>
            </h2>
            
            <div 
              className="relative"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed text-justify font-light">
                I am a B.Tech student in <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-semibold">Artificial Intelligence & Machine Learning</span> (JIET, 2026) with a passion for creating fast, accessible, and elegant web experiences. I enjoy integrating intelligent AI features to make applications smarter and more user-friendly.
              </p>
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-full opacity-50" />
            </div>

            {/* Enhanced Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full">
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto group"
              >
                <button 
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] text-white font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <FileText className="w-5 h-5" />
                  Download CV
                </button>
              </a>

              <a href="#Portfolio" className="w-full sm:w-auto group">
                <button 
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl border-2 border-purple-400/50 text-purple-400 font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 hover:bg-purple-400/10 hover:border-purple-400 relative overflow-hidden backdrop-blur-sm"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-transparent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Code className="w-5 h-5" />
                  View Projects
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        {/* Simple Experience Card at the bottom */}
        <div className="flex justify-center mt-16">
          <div className="w-full max-w-md">
            <SimpleExperienceCard years={YearExperience} />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        @keyframes float-random {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-5px); }
          75% { transform: translateY(-30px) translateX(-10px); }
        }
        @keyframes spin-slower {
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-random {
          animation: float-random 8s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 12s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);