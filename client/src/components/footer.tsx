import React from "react";
import { Link } from "wouter";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Star,
  Heart
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="footer-advanced relative mt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-pink-900/20" />
      <div className="absolute inset-0 backdrop-blur-sm" />
      
      {/* Floating Orbs */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-float-footer" />
      <div className="absolute top-20 right-20 w-24 h-24 bg-purple-500/10 rounded-full blur-xl animate-float-delayed" />
      <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-pink-500/10 rounded-full blur-xl animate-float-slow" />
      
      <div className="relative z-10 glass-effect border-t border-white/20">
        <div className="container mx-auto px-6 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Celestial Nexus
                  </h3>
                  <p className="text-sm text-gray-400">Learning Solutions</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Empowering minds through innovative e-learning experiences. 
                Join millions of learners in their journey to excellence with our 
                cutting-edge educational platform.
              </p>
              
              <div className="flex space-x-4">
                <div className="social-icon bg-blue-500/20 hover:bg-blue-500/40 p-2 rounded-lg transition-all duration-300 cursor-pointer group">
                  <Facebook className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="social-icon bg-sky-500/20 hover:bg-sky-500/40 p-2 rounded-lg transition-all duration-300 cursor-pointer group">
                  <Twitter className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="social-icon bg-pink-500/20 hover:bg-pink-500/40 p-2 rounded-lg transition-all duration-300 cursor-pointer group">
                  <Instagram className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="social-icon bg-blue-600/20 hover:bg-blue-600/40 p-2 rounded-lg transition-all duration-300 cursor-pointer group">
                  <Linkedin className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                </div>
                <div className="social-icon bg-red-500/20 hover:bg-red-500/40 p-2 rounded-lg transition-all duration-300 cursor-pointer group">
                  <Youtube className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-blue-400" />
                Learn
              </h4>
              <div className="space-y-3">
                {[
                  { label: "Browse Courses", href: "/" },
                  { label: "My Learning", href: "/dashboard" },
                  { label: "Certifications", href: "#" },
                  { label: "Skill Assessments", href: "#" },
                  { label: "Learning Paths", href: "#" },
                  { label: "Free Resources", href: "#" }
                ].map((link, index) => (
                  <Link key={index} href={link.href}>
                    <a className="block text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 group">
                      <span className="group-hover:text-blue-400">{link.label}</span>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Support */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white flex items-center">
                <Users className="w-5 h-5 mr-2 text-purple-400" />
                Support
              </h4>
              <div className="space-y-3">
                {[
                  { label: "Help Center", href: "#" },
                  { label: "Contact Support", href: "#" },
                  { label: "Community", href: "#" },
                  { label: "System Status", href: "#" },
                  { label: "Documentation", href: "#" },
                  { label: "API Reference", href: "#" }
                ].map((link, index) => (
                  <a key={index} href={link.href} className="block text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 group">
                    <span className="group-hover:text-purple-400">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
            
            {/* Contact */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white flex items-center">
                <Award className="w-5 h-5 mr-2 text-pink-400" />
                Connect
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3 group">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/40 transition-colors">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white">hello@celestialnexus.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 group">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/40 transition-colors">
                    <Phone className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 group">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/40 transition-colors">
                    <MapPin className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white">San Francisco, CA</p>
                  </div>
                </div>
              </div>
              
              {/* Newsletter */}
              <div className="mt-8 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-white/10">
                <h5 className="text-white font-medium mb-2">Stay Updated</h5>
                <p className="text-sm text-gray-400 mb-3">Get the latest courses and updates</p>
                <div className="flex space-x-2">
                  <input 
                    type="email" 
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
                  />
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12 border-y border-white/10">
            {[
              { icon: Users, label: "Active Learners", value: "2.5M+", color: "blue" },
              { icon: BookOpen, label: "Courses", value: "50K+", color: "purple" },
              { icon: Award, label: "Certificates", value: "1M+", color: "pink" },
              { icon: Star, label: "Rating", value: "4.9/5", color: "yellow" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`w-12 h-12 mx-auto mb-3 bg-${stat.color}-500/20 rounded-full flex items-center justify-center group-hover:bg-${stat.color}-500/40 transition-colors`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
                <div className={`text-2xl font-bold text-${stat.color}-400 mb-1`}>{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-400">
              <p>&copy; 2024 Celestial Nexus. All rights reserved.</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>for learners worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;