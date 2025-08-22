import React, { useEffect, memo, useState } from "react"
import { Mail, Phone, MapPin, Send, User, MessageSquare, Sparkles, Heart, Star, Zap, Github, Linkedin, Twitter, Instagram } from "lucide-react"

// Floating particles component
const FloatingParticles = memo(() => {
  const particles = Array.from({ length: 15 }, (_, i) => (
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

// Enhanced Header
const Header = memo(() => (
  <div className="text-center lg:mb-12 mb-8 px-[5%] relative">
    <div className="relative z-10">
      {/* Skills Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Contact Me
          </h2>
          <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Let's Build Something Amazing Together
        </p>
      </div>
    </div>
    <div className="flex justify-center gap-4 mt-4">
      <Heart className="w-4 h-4 text-red-400 animate-bounce" style={{ animationDelay: '0s' }} />
      <Star className="w-4 h-4 text-yellow-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
      <Zap className="w-4 h-4 text-blue-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
    </div>
  </div>
));

// Contact Info Card
const ContactInfoCard = memo(({ icon: Icon, title, value, color, animation }) => (
  <div 
    className="relative group cursor-pointer"
    data-aos={animation}
    data-aos-duration="1000"
  >
    <div className="relative z-10 bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-purple-400/20 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] h-full">
      
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-5 group-hover:opacity-20 transition-all duration-500`}></div>
      
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
          <Icon className="w-8 h-8 text-purple-300" />
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-gray-200 mb-2">
            {title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            {value}
          </p>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
    </div>
  </div>
));

// Social Media Links
const SocialLinks = memo(() => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/vickysingh009", color: "hover:text-gray-300" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/vicky-singh-60225624b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", color: "hover:text-blue-400" },
    { icon: Twitter, href: "https://twitter.com", color: "hover:text-blue-300" },
    { icon: Instagram, href: "https://instagram.com", color: "hover:text-pink-400" },
  ];

  return (
    <div className="flex justify-center gap-6 mt-8" data-aos="fade-up" data-aos-duration="1200">
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-12 h-12 rounded-xl bg-gradient-to-br from-gray-800/60 to-gray-700/60 border border-purple-400/20 flex items-center justify-center text-gray-400 transition-all duration-300 hover:scale-110 hover:border-purple-400/40 backdrop-blur-xl ${social.color}`}
        >
          <social.icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
});

// Contact Form
const ContactForm = memo(() => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can add form validation and submission logic here
    alert('Thank you for your message! I\'ll get back to you soon.');
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="relative" data-aos="fade-left" data-aos-duration="1000">
      <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-xl rounded-3xl p-8 border border-purple-400/20 overflow-hidden">
        
        <div className="absolute -z-10 inset-0 bg-gradient-to-br from-purple-600/5 via-pink-600/5 to-blue-600/5 opacity-50"></div>
        
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6 text-center">
          Send Me a Message
        </h3>
        
        <div className="space-y-6">
          {/* Name Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors duration-300" />
            </div>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-200 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 backdrop-blur-sm"
            />
          </div>

          {/* Email Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors duration-300" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-200 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 backdrop-blur-sm"
            />
          </div>

          {/* Message Input */}
          <div className="relative group">
            <div className="absolute top-3 left-0 pl-3 flex pointer-events-none">
              <MessageSquare className="h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors duration-300" />
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="5"
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-gray-200 placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 resize-none backdrop-blur-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] text-white font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.5)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
});

const ContactPage = () => {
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

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "vicky.22jdaiml9@jietjodhpur.ac.in",
      color: "from-blue-600 to-purple-600",
      animation: "fade-right"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "use email",
      color: "from-green-600 to-blue-600",
      animation: "fade-up"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Jodhpur",
      color: "from-red-600 to-pink-600",
      animation: "fade-left"
    }
  ];

  return (
    <div
      className="min-h-screen pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm:mt-0 relative" 
      id="Contact"
    >
      <FloatingParticles />
      
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-16 relative z-10">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <ContactInfoCard key={index} {...info} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Side - Contact Form */}
          <ContactForm />

          {/* Right Side - Additional Info */}
          <div className="space-y-8" data-aos="fade-right" data-aos-duration="1200">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] block">
                  Let's Connect
                </span>
              </h3>
              
              <div className="relative">
                <p className="text-lg sm:text-xl text-gray-300 leading-relaxed text-justify font-light mb-6">
                  I'm always excited to discuss new opportunities, collaborate on interesting projects, or simply have a chat about technology and innovation. Whether you have a project in mind or just want to connect, feel free to reach out!
                </p>
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-full opacity-50" />
              </div>

              {/* Response Time Info */}
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-xl">
                <h4 className="text-lg font-semibold text-purple-300 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Quick Response
                </h4>
                <p className="text-gray-300 text-sm">
                  I typically respond to messages within 24 hours. For urgent matters, feel free to connect with me on social media for faster communication.
                </p>
              </div>
            </div>

            {/* Social Media Links */}
            <SocialLinks />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-random {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-5px); }
          75% { transform: translateY(-30px) translateX(-10px); }
        }
        .animate-float-random {
          animation: float-random 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(ContactPage);