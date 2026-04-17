import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Building2, Building, CheckCircle2, Menu, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import land1 from "../../assets/land1.png";
import land2 from "../../assets/land2.png";
import photo3 from "../../assets/photo3.png";

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const slides = [
    { id: 1, image: land2, title: "" },
    { id: 2, image: land1, title: "" },
    { id: 3, image: photo3, title: "Manage Internships Easily" }
  ];

  const [current, setCurrent] = useState(0);
  const length = slides.length;

  // ✅ Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 4000); // 🔥 4 seconds

    return () => clearInterval(timer);
  }, [length]);

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-blue-400 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">CompusLink</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/login" className="text-slate-600 hover:text-primary-600 transition-colors font-medium">
                Sign In
              </Link>
              <Link to="/register">
                <Button size="sm" className="bg-primary-600 hover:bg-primary-700">
                  Get Started
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-primary-600 hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white">
              <div className="px-4 py-3 space-y-3">
                <Link 
                  to="/login" 
                  className="block text-slate-600 hover:text-primary-600 transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button size="sm" className="w-full bg-primary-600 hover:bg-primary-700">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
       {/* Slideshow */}
      <div className="relative w-full h-screen overflow-hidden  ">

        {/* Slide Container */}
        <div
          className="flex h-full transition-transform duration-700 ease-in-out "
          style={{transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="w-full h-screen flex-shrink-0 bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30"></div>

              {/* Text */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
                <h1 className="text-3xl md:text-5xl font-bold">
                  {slide.title}
                </h1>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <button
          onClick={() =>
            setCurrent(current === 0 ? length - 1 : current - 1)
          }
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 p-3 rounded-full z-20"
        >
          &#10094;
        </button>

        <button
          onClick={() =>
            setCurrent(current === length - 1 ? 0 : current + 1)
          }
          className="absolute top-1/2 right-4 -translate-y-1/2  bg-white/70 p-3 rounded-full z-20"
        >
          &#10095;
        </button>
      </div>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Unified Ecosystem</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Everything you need to manage the entire internship lifecycle in one place.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Student Card */}
          <div className="bg-blue-200 border border-slate-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="h-14 w-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
              <GraduationCap size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">For Students</h3>
            <ul className="space-y-3 text-slate-600 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Apply to verified companies</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Track application statuses</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Log daily progress</li>
            </ul>
          </div>

          {/* Company Card */}
          <div className="bg-blue-200 border border-slate-100 rounded-2xl p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-shadow relative -top-4 mt-6">
            <div className="h-14 w-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-700 mb-6">
              <Building2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 ">For Companies</h3>
            <ul className="space-y-3 text-slate-600 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Post internship listings</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Evaluate smart matches</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Manage applicant pools</li>
            </ul>
          </div>

          {/* Institution Card */}
          <div className="bg-blue-200 border border-slate-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="h-14 w-14 bg-primary-50 rounded-xl flex items-center justify-center text-primary-800 mb-6">
              <Building size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">For Institutions</h3>
            <ul className="space-y-3 text-slate-600 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Monitor student progress</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Manage company relations</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500" /> Generate program reports</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-300 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to bridge the gap?</h2>
          <p className="text-primary-200 mb-10 text-lg">Join thousands of students and leading companies finding their perfect match.</p>
          <Link to="/register">
            <Button size="lg" className=" ">
              Create an account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
