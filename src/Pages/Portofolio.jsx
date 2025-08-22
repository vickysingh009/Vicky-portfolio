import React, { useState } from "react";
import { Code, Database, Cpu, Users, ExternalLink, Github, Star, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const PortfolioShowcase = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);

  // ✅ Skill Categories with enhanced data
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code className="w-6 h-6 text-cyan-400" />,
      description:
        "HTML5, CSS3, Bootstrap, JavaScript (ES6+), React.js, API Integration, Shadcn-UI, Git, GitHub",
      tags: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "React.js", "REST APIs", "Git", "GitHub"],
      color: "from-cyan-500/20 to-blue-600/20",
      borderColor: "border-cyan-400/30",
      glowColor: "shadow-cyan-400/20",
    },
    {
      title: "Backend & Database",
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      description: "Node.js, MongoDB, SQL",
      tags: ["Node.js", "MongoDB", "SQL"],
      color: "from-emerald-500/20 to-teal-600/20",
      borderColor: "border-emerald-400/30",
      glowColor: "shadow-emerald-400/20",
    },
    {
      title: "AI & Tools",
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      description: "Python, NumPy, Pandas, OpenCV (Computer Vision)",
      tags: ["Python", "NumPy", "Pandas", "OpenCV", "TensorFlow"],
      color: "from-purple-500/20 to-pink-600/20",
      borderColor: "border-purple-400/30",
      glowColor: "shadow-purple-400/20",
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-6 h-6 text-orange-400" />,
      description: "Communication, Problem-Solving, Leadership, Team Collaboration",
      tags: ["Communication", "Problem-Solving", "Leadership", "Team Collaboration"],
      color: "from-orange-500/20 to-red-600/20",
      borderColor: "border-orange-400/30",
      glowColor: "shadow-orange-400/20",
    },
  ];

  // ✅ Enhanced Projects with ratings and status
  const projects = [
    {
      title: "Portfolio Website",
      description: "A modern portfolio built with React and Tailwind CSS featuring smooth animations and responsive design.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["React.js", "Tailwind", "Framer Motion"],
      featured: true,
      status: "Live",
    },
    {
      title: "E-commerce App",
      description: "Full-stack MERN application with authentication, cart system, and payment integration.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      featured: true,
      status: "Live",
    },
    {
      title: "AI Chatbot",
      description: "An intelligent chatbot using NLP and React frontend with real-time message processing.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["Python", "NLP", "React"],
      featured: false,
      status: "Beta",
    },
    {
      title: "AI Assistant (Jarvis)",
      description: "An intelligent AI assistant with voice recognition, natural language processing, and smart automation capabilities.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["Python", "NLP", "Voice AI"],
      featured: false,
      status: "Live",
    },
    {
      title: "Task Manager",
      description: "A productivity app to track daily tasks with drag-and-drop functionality and team collaboration.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["React", "Redux", "Drag&Drop"],
      featured: false,
      status: "Live",
    },
   
    {
      title: "Social Media App",
      description: "A social app with posts, likes, comments, and real-time notifications.",
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["React", "Firebase", "CSS"],
      featured: false,
      status: "Development",
    },
   
    {
      title: "Face Recognition App",
      description: "Real-time face recognition using deep learning models with high accuracy detection.",
      image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=250&fit=crop",
      link: "https://github.com/vickysingh009",
      tags: ["Python", "OpenCV", "TensorFlow"],
      featured: true,
      status: "Live",
    },
  ];

  const PROJECTS_BEFORE_SEE_ALL = 4;
  const displayedProjects = showAllProjects ? projects : projects.slice(0, PROJECTS_BEFORE_SEE_ALL);

  const getStatusBadge = (status) => {
    const statusStyles = {
      Live: "bg-green-500/20 text-green-400 border-green-400/30",
      Beta: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
      Development: "bg-blue-500/20 text-blue-400 border-blue-400/30"
    };
    return statusStyles[status] || statusStyles.Live;
  };

  // Navigation functions for mobile skills carousel
  const nextSkill = () => {
    setCurrentSkillIndex((prev) => (prev + 1) % skillCategories.length);
  };

  const prevSkill = () => {
    setCurrentSkillIndex((prev) => (prev - 1 + skillCategories.length) % skillCategories.length);
  };

  return (
    <section
      id="portfolio"
      className="py-8 md:py-16 px-4 md:px-6 lg:px-20 bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900 text-white scroll-mt-20 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10">
        {/* Skills Section */}
        <div className="text-center mb-8 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-purple-400 animate-pulse" />
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Skills
            </h2>
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 animate-pulse" />
          </div>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto px-4">
            Crafting digital experiences with cutting-edge technologies
          </p>
        </div>

        {/* Mobile Skills Overview - Show all skill titles */}
        <div className="md:hidden mb-6">
          <div className="flex justify-center">
            <div className="flex flex-wrap justify-center gap-2 max-w-sm">
              {skillCategories.map((skill, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentSkillIndex(idx)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium 
                    transition-all duration-300 cursor-pointer border
                    ${currentSkillIndex === idx 
                      ? 'bg-purple-600/30 border-purple-400/50 text-purple-200' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                    }
                  `}
                >
                  <div className="w-4 h-4">
                    {React.cloneElement(skill.icon, { className: "w-4 h-4" })}
                  </div>
                  <span className="truncate">{skill.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Skills Grid */}
        <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mt-12">
          {skillCategories.map((skill, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredSkill(idx)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={`
                relative bg-gradient-to-br ${skill.color} backdrop-blur-sm
                border ${skill.borderColor} p-8 rounded-3xl 
                transition-all duration-500 cursor-pointer group
                ${hoveredSkill === idx ? `shadow-2xl ${skill.glowColor} scale-105 border-opacity-60` : 'shadow-lg hover:shadow-xl'}
                hover:border-opacity-50 transform hover:scale-[1.02]
              `}
              style={{
                animationDelay: `${idx * 200}ms`,
                animation: 'fadeInUp 0.8s ease-out forwards'
              }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-50 transition-opacity duration-500 blur-xl`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${skill.color} border ${skill.borderColor}`}>
                    {skill.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                    {skill.title}
                  </h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {skill.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 text-xs font-medium bg-white/10 backdrop-blur-sm rounded-full 
                               border border-white/20 text-white hover:bg-white/20 hover:scale-105 
                               transition-all duration-300 cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Skills Carousel */}
        <div className="md:hidden relative">
          <div className="flex items-center justify-center gap-4">
            {/* Previous Button */}
            <button
              onClick={prevSkill}
              className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 
                       border border-purple-400/30 text-purple-300 rounded-full
                       hover:bg-gradient-to-r hover:from-purple-600/30 hover:to-pink-600/30
                       hover:border-purple-400/50 transition-all duration-300
                       active:scale-95"
              aria-label="Previous skill"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Current Skill Card */}
            <div className="flex-1 max-w-sm">
              {skillCategories.map((skill, idx) => (
                <div
                  key={idx}
                  className={`
                    transition-all duration-500 transform
                    ${idx === currentSkillIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute inset-0 pointer-events-none'}
                  `}
                >
                  <div
                    className={`
                      relative bg-gradient-to-br ${skill.color} backdrop-blur-sm
                      border ${skill.borderColor} p-6 rounded-2xl 
                      shadow-lg ${skill.glowColor}
                    `}
                  >
                    {/* Glow effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} opacity-50 blur-xl`}></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-xl bg-gradient-to-br ${skill.color} border ${skill.borderColor}`}>
                          {skill.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">
                          {skill.title}
                        </h3>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {skill.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {skill.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 text-xs font-medium bg-white/10 backdrop-blur-sm rounded-full 
                                     border border-white/20 text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSkill}
              className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 
                       border border-purple-400/30 text-purple-300 rounded-full
                       hover:bg-gradient-to-r hover:from-purple-600/30 hover:to-pink-600/30
                       hover:border-purple-400/50 transition-all duration-300
                       active:scale-95"
              aria-label="Next skill"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Skill Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {skillCategories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSkillIndex(idx)}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${idx === currentSkillIndex 
                    ? 'bg-purple-400 w-6' 
                    : 'bg-white/30 hover:bg-white/50'
                  }
                `}
                aria-label={`Go to skill ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="mt-16 md:mt-32">
          <div className="text-center mb-8 md:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 animate-pulse" />
              <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">
                Projects
              </h2>
              <Star className="w-6 h-6 md:w-8 md:h-8 text-orange-400 animate-pulse" />
            </div>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto px-4">
              Innovative solutions built with passion and precision
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mt-8 md:mt-12">
            {displayedProjects.map((project, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
                className={`
                  relative bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm
                  border border-gray-700/50 rounded-2xl md:rounded-3xl overflow-hidden group
                  transition-all duration-500 transform hover:scale-105
                  ${hoveredProject === idx ? 'shadow-2xl shadow-purple-500/20 border-purple-400/30' : 'shadow-lg'}
                  ${project.featured ? 'ring-2 ring-purple-400/30' : ''}
                `}
                style={{
                  animationDelay: `${idx * 150}ms`,
                  animation: 'fadeInUp 0.8s ease-out forwards'
                }}
              >
                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-3 md:top-4 left-3 md:left-4 z-20">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs font-bold text-white flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      <span className="hidden xs:inline">Featured</span>
                    </div>
                  </div>
                )}

                {/* Status badge */}
                <div className="absolute top-3 md:top-4 right-3 md:right-4 z-20">
                  <div className={`px-2 py-1 md:px-3 md:py-1 rounded-full text-xs font-bold border ${getStatusBadge(project.status)}`}>
                    {project.status}
                  </div>
                </div>

                {/* Image with overlay effect */}
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {project.tags?.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 md:px-3 md:py-1 text-xs bg-gradient-to-r from-gray-700/50 to-gray-600/50 
                                 rounded-full text-purple-300 border border-gray-600/30
                                 hover:from-purple-600/20 hover:to-pink-600/20 hover:border-purple-400/30
                                 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 md:gap-3 pt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-3 
                               bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs md:text-sm font-medium 
                               rounded-lg md:rounded-xl hover:from-purple-500 hover:to-pink-500 transform hover:scale-105
                               transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                    >
                      <Github className="w-3 h-3 md:w-4 md:h-4" />
                      Code
                    </a>
                    <button className="px-3 py-2 md:px-4 md:py-3 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 
                                     border border-cyan-400/30 text-cyan-400 text-xs md:text-sm font-medium 
                                     rounded-lg md:rounded-xl hover:bg-gradient-to-r hover:from-cyan-600/30 hover:to-blue-600/30
                                     hover:border-cyan-400/50 transform hover:scale-105
                                     transition-all duration-300 flex items-center justify-center">
                      <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {projects.length > PROJECTS_BEFORE_SEE_ALL && (
            <div className="mt-8 md:mt-16 text-center">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="group px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 
                         text-white rounded-xl md:rounded-2xl shadow-xl hover:shadow-purple-500/25 
                         transform hover:scale-105 transition-all duration-300 
                         border border-purple-400/30 hover:border-purple-400/50
                         relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 
                              translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                <span className="relative z-10 flex items-center gap-2">
                  {showAllProjects ? "Show Less" : "Explore All Projects"}
                  {!showAllProjects && <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />}
                </span>
              </button>
            </div>
          )}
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

export default PortfolioShowcase;