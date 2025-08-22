import React from "react";
import { GraduationCap, Calendar, Award, CheckCircle } from "lucide-react";

const EducationShowcase = () => {

  // Education data
  const education = {
    institution: "Jodhpur Institute Of Engineering & Technology",
    period: "Sept 2022 - 2026",
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    cgpa: "8.6/10",
    status: "Pursuing"
  };

  return (
    <section
      id="education"
      className="py-16 px-6 md:px-20 bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900 text-white scroll-mt-20 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="w-8 h-8 text-indigo-400 animate-pulse" />
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Education
            </h2>
            <GraduationCap className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Building strong foundations in Artificial Intelligence and Machine Learning
          </p>
        </div>

        {/* Main Education Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-gradient-to-br from-indigo-500/20 to-purple-600/20 backdrop-blur-sm
                         border border-indigo-400/30 p-8 md:p-12 rounded-3xl 
                         transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-400/20 
                         hover:scale-105 hover:border-indigo-400/50 group">
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 opacity-0 group-hover:opacity-50 transition-opacity duration-500 blur-xl"></div>
            
            {/* Status Badge */}
            <div className="absolute top-6 right-6">
              <div className="bg-green-500/20 text-green-400 border border-green-400/30 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {education.status}
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                {/* Institution Icon and Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-400/30">
                      <GraduationCap className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                        {education.institution}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>{education.period}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xl font-semibold text-indigo-300 mb-2">{education.degree}</h4>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 rounded-full">
                          <Award className="w-4 h-4" />
                          <span className="font-semibold">CGPA: {education.cgpa}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default EducationShowcase;