import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (

    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-slate-950/90 backdrop-blur-2xl shadow-2xl border-b border-purple-500/30'
        : 'bg-slate-950/50 backdrop-blur-xl border-b border-white/5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo - Ultra premium floating effect */}
          <div className="flex items-center gap-3 group cursor-pointer relative">
            {/* Glow effect */}
            <div className="absolute -inset-3 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-violet-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-700"></div>

            {/* Logo text with animated gradient */}
            <div className="relative">
              <span onClick={() => {navigate('/');setIsMobileMenuOpen(false);setIsAboutOpen(false); }} className="text-3xl font-black bg-gradient-to-r from-white via-purple-200 to-violet-200 bg-clip-text text-transparent tracking-tight">
                Ryze
              </span>
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-full"></div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 select-none">
            {/* Nav Links */}
            <div className="flex items-center gap-2">
              <NavLink onClick={() => navigate('/case-studies')} className="cursor-pointer" icon={<TrendingUp className="w-4 h-4" />}>
                Case Studies
              </NavLink>

              {/* About Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 px-5 py-2.5 text-white/80 hover:text-white rounded-xl hover:bg-white/5 transition-all duration-300 group">
                  <span className="font-semibold">About Us</span>
                  <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                </button>


                {/* Dropdown menu */}
                <div className="absolute top-full left-0 mt-3 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2">
                  <div className="bg-slate-900/95 backdrop-blur-2xl border border-purple-500/20 rounded-2xl shadow-2xl shadow-purple-500/10 overflow-hidden">
                    <div className="p-2 space-y-1">
                      <button onClick={() => navigate('/ourStory')} className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-white hover:bg-purple-500/10 rounded-xl transition-all duration-200 group/item w-full cursor-pointer">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 group-hover/item:scale-150 transition-transform"></div>
                        <span className="font-medium">Our Story</span>
                      </button>
                      <button onClick={() => navigate()} className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-white hover:bg-purple-500/10 rounded-xl transition-all duration-200 group/item  w-full cursor-pointer">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 group-hover/item:scale-150 transition-transform"></div>
                        <span className="font-medium">Community</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>


              <NavLink href="#pricing" icon={<Sparkles className="w-4 h-4" />}>
                Pricing
              </NavLink>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <button className=" cursor-pointer px-6 py-2.5 text-white/90 hover:text-white font-semibold rounded-xl hover:bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                Sign In
              </button>

              {/* Premium CTA with multiple animation layers */}
              <button className="group cursor-pointer  relative px-6 py-2.5 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-violet-600 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"></div>

                <span className="relative text-white flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
        <div className="bg-slate-950/95 backdrop-blur-2xl border-t border-purple-500/20">
          <div className="px-6 py-6 space-y-3">
            <MobileNavLink onClick={() => {navigate('/case-studies');setIsMobileMenuOpen(!isMobileMenuOpen);setIsAboutOpen(false);}}>Case Studies</MobileNavLink>

            <div>
              <button
                onClick={() => setIsAboutOpen(!isAboutOpen)}
                className="flex items-center justify-between w-full text-white/80 hover:text-white font-semibold py-3 transition-colors"
              >
                About Us
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isAboutOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`space-y-2 overflow-hidden transition-all duration-300 ${isAboutOpen ? 'max-h-32 mt-2' : 'max-h-0'}`}>
                <button onClick={() => {navigate('/ourStory');setIsMobileMenuOpen(!isMobileMenuOpen);setIsAboutOpen(false);}} className="block pl-4 py-2 text-white/70 hover:text-purple-400 transition-colors font-medium">Our Story</button>
                <button onClick={() => {navigate('');setIsMobileMenuOpen(!isMobileMenuOpen);setIsAboutOpen(false);}} className="block pl-4 py-2 text-white/70 hover:text-purple-400 transition-colors font-medium">Community</button>
              </div>
            </div>

            <MobileNavLink onClick={() => {navigate('');setIsMobileMenuOpen(!isMobileMenuOpen);setIsAboutOpen(false);}}>Pricing</MobileNavLink>

            <div className="pt-4 space-y-3">
              <button className="cursor-pointer w-full px-6 py-3 text-white/90 font-semibold rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 transition-all">
                Sign In
              </button>
              <button className="w-full cursor-pointer px-6 py-3 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-violet-600 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>



  );
}

// Reusable Nav Link Component
function NavLink({ onClick, icon, children }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 px-5 py-2.5 cursor-pointer text-white/80 hover:text-white rounded-xl hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
    >
      {icon && <span className="text-purple-400 group-hover:scale-110 transition-transform duration-300">{icon}</span>}
      <span className="font-semibold">{children}</span>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent transition-all duration-500"></div>
    </button>
  );
}

// Mobile Nav Link Component
function MobileNavLink({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="block py-3 text-white/80 hover:text-white font-semibold transition-colors relative pl-4 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-full before:bg-gradient-to-r before:from-purple-500 before:to-fuchsia-500 before:scale-0 hover:before:scale-100 before:transition-transform"
    >
      {children}
    </button>
  );
}