import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  ArrowRight, 
  Star, 
  ChevronDown, 
  ChevronUp,
  Menu,
  X,
  ShieldCheck,
  Lock,
  MessageSquareText,
  ClipboardCheck,
  FileText,
  MessageCircle
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#6B3A22] font-sans pb-20 md:pb-0">
      {/* Fonts Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 40s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 40s linear infinite;
        }
      `}</style>

      {/* Sticky Mobile CTA */}
      <AnimatePresence>
        {showStickyCTA && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/95 backdrop-blur-lg border-t border-[#E5E0D5] md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
          >
            <a 
              href="https://getwellvia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-black text-white font-semibold text-center py-3.5 rounded-full shadow-lg"
            >
              Get started
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner */}
      <div className="bg-[#F2F0ED] text-[#6B3A22] text-sm md:text-base py-6 md:py-8 px-4 border-b border-[#E5E0D5] flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
        <span className="opacity-90 font-medium">Limited Time: First Month Starting at $129</span>
        <button className="bg-[#E8895A] text-white text-xs md:text-sm font-bold px-8 py-3 rounded-full hover:bg-[#D77443] transition-colors shadow-sm">
          Click to claim
        </button>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm transition-all duration-300 border-b border-transparent">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16 relative">
            <div className="hidden md:flex items-center space-x-6 absolute left-0">
              <a href="#" className="text-sm font-medium text-[#6B3A22] hover:text-[#7A3E1D] transition-colors">Weight Loss</a>
              <a href="#" className="text-sm font-medium text-[#6B3A22] hover:text-[#7A3E1D] transition-colors">Hair</a>
              <a href="#" className="text-sm font-medium text-[#6B3A22] hover:text-[#7A3E1D] transition-colors">Sex</a>
              <a href="#" className="text-sm font-medium text-[#6B3A22] hover:text-[#7A3E1D] transition-colors">Skin</a>
            </div>
            
            <img src="/images/wellvia-logo.png" alt="Wellvia" className="h-8 md:h-10 object-contain" />
          </div>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-[#E5E0D5] overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <a href="#" className="block w-full text-left px-4 py-3 rounded-lg hover:bg-[#F2F0ED] text-[#6B3A22] font-medium">Weight Loss</a>
                <a href="#" className="block w-full text-left px-4 py-3 rounded-lg hover:bg-[#F2F0ED] text-[#6B3A22] font-medium">Hair</a>
                <a href="#" className="block w-full text-left px-4 py-3 rounded-lg hover:bg-[#F2F0ED] text-[#6B3A22] font-medium">Sex</a>
                <a href="#" className="block w-full text-left px-4 py-3 rounded-lg hover:bg-[#F2F0ED] text-[#6B3A22] font-medium">Skin</a>
                <div className="pt-2 px-4">
                  <a 
                    href="https://getwellvia.com/"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="block w-full text-center bg-black text-white py-3.5 rounded-full font-semibold hover:bg-gray-800"
                  >
                    Get started
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-5 pt-4 lg:pt-16 lg:pr-12">
            <div className="flex justify-center md:justify-start">
              <div className="inline-block bg-[#E8895A] text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6">
                FSA & HSA eligible
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-[4rem] leading-[1.1] font-serif font-medium mb-8 text-[#1A1A1A] text-center md:text-left">
              Weight loss treatments that <span className="text-[#E8895A]">put you first</span>
            </h1>
            
            <div className="space-y-4 mb-10 max-w-md mx-auto md:mx-0">
              {[
                "A range of prescription treatment options",
                "Plans tailored to your unique needs",
                "Ongoing care and check-ins included, 100% online"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E8895A] flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} className="text-white stroke-[3]" />
                  </div>
                  <span className="text-[#1A1A1A] font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col gap-3 mb-12 max-w-md mx-auto md:mx-0">
              <a 
                href="https://getwellvia.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-8 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-colors text-center shadow-lg"
              >
                Get started
              </a>
              <a 
                href="#"
                className="w-full px-8 py-4 bg-[#F9F7F2] border border-[#E5E0D5] text-[#1A1A1A] font-bold rounded-full hover:border-black transition-colors text-center"
              >
                See if treatment is right for me
              </a>
            </div>

            <div className="text-[10px] text-gray-500 space-y-2 max-w-md mx-auto md:mx-0 text-center md:text-left">
              <p>Compounded drug products are not approved or evaluated for safety, effectiveness, or quality by the FDA. Rx required.</p>
              <p>Prescription products require an online consultation with a healthcare provider who will determine if a prescription is appropriate.</p>
            </div>
          </div>

          {/* Right Carousel Images */}
          <div className="lg:col-span-7 h-full mt-12 lg:mt-0 relative overflow-hidden">
            <div className="flex flex-col gap-6">
              {/* Top Row - Moves Left */}
              <div className="flex gap-6 w-max animate-marquee-left hover:[animation-play-state:paused]">
                {[...Array(6)].map((_, i) => (
                  <div key={`row1-${i}`} className="flex gap-6">
                    {[
                      "/images/injectable-semaglutide.png",
                      "/images/oral-semaglutide.png",
                      "/images/injectable-tirzepatide.png",
                      "/images/oral-tirzepatide.png"
                    ].map((img, j) => (
                      <div key={`img1-${i}-${j}`} className="w-48 h-48 md:w-64 md:h-64 rounded-[2rem] overflow-hidden bg-[#F2F0ED] shrink-0 border border-[#E5E0D5]">
                        <img src={img} alt="Product" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Bottom Row - Moves Right */}
              <div className="flex gap-6 w-max animate-marquee-right hover:[animation-play-state:paused]">
                {[...Array(6)].map((_, i) => (
                  <div key={`row2-${i}`} className="flex gap-6">
                    {[
                      "/images/oral-tirzepatide.png",
                      "/images/injectable-tirzepatide.png",
                      "/images/oral-semaglutide.png",
                      "/images/injectable-semaglutide.png"
                    ].map((img, j) => (
                      <div key={`img2-${i}-${j}`} className="w-48 h-48 md:w-64 md:h-64 rounded-[2rem] overflow-hidden bg-[#F2F0ED] shrink-0 border border-[#E5E0D5]">
                        <img src={img} alt="Product" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Gradient Overlays for smooth fade */}
            <div className="absolute inset-y-0 left-0 w-8 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-8 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Treatment Options */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-[#1A1A1A]">
              Doctor-trusted weight loss <span className="text-[#E8895A]">treatment options</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Get access to a range of treatment options to fit your lifestyle and preferences, such as injections and oral medication kits, if a provider determines they're right for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 1: GLP-1 Injections */}
            <div className="rounded-[2rem] p-8 text-white relative overflow-hidden min-h-[600px] group shadow-xl flex flex-col justify-between">
              {/* Background Image & Overlay */}
              <div className="absolute inset-0">
                <img 
                  src="/images/injectable-semaglutide.png" 
                  alt="Injectable Semaglutide" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 transition-colors duration-500" />
              </div>

              <div className="relative z-10">
                <div className="inline-block bg-[#E8895A] text-white rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-4">
                  FSA & HSA eligible
                </div>
                <h3 className="text-3xl font-serif font-medium mb-2 !text-white drop-shadow-md">GLP-1 injections</h3>
                <p className="text-white/90 text-sm font-medium max-w-xs drop-shadow-sm">Doctor trusted treatment options, including daily or weekly injections.</p>
              </div>

              <div className="relative z-10">
                <button className="w-full py-4 bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold rounded-full hover:bg-white/30 transition-colors">
                  See if GLP-1s are right for me
                </button>
              </div>
            </div>

            {/* Card 2: Oral Medications */}
            <div className="rounded-[2rem] p-8 text-white relative overflow-hidden min-h-[600px] group shadow-xl flex flex-col justify-between">
              {/* Background Image & Overlay */}
              <div className="absolute inset-0">
                <img 
                  src="/images/oral-tirzepatide.png" 
                  alt="Oral Tirzepatide" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 transition-colors duration-500" />
              </div>

              <div className="relative z-10">
                <div className="inline-block bg-[#E8895A] text-white rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-4">
                  FSA & HSA eligible
                </div>
                <h3 className="text-3xl font-serif font-medium mb-2 !text-white drop-shadow-md">Oral medications</h3>
                <p className="text-white/90 text-sm font-medium max-w-xs drop-shadow-sm">Lose weight with injection-free weight loss treatment plans.</p>
              </div>

              <div className="relative z-10">
                <button className="w-full py-4 bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold rounded-full hover:bg-white/30 transition-colors">
                  See if orals are right for me
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <a href="https://getwellvia.com/" className="inline-block w-full md:w-auto px-12 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-colors shadow-lg">
              Start your free assessment
            </a>
          </div>
        </div>
      </section>

      {/* Why Wellvia */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#1A1A1A] mb-12">
            Why choose Wellvia?
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Access to Care Team Card */}
            <div className="bg-[#F2F0ED] rounded-[2rem] p-8 md:p-12 border border-[#E5E0D5]">
              <h3 className="text-2xl font-serif font-medium text-[#7A3E1D] mb-2">
                Access to <br />
                <span className="text-[#1A1A1A]">a Care Team</span>
              </h3>
              
              <div className="flex justify-center -space-x-4 my-12">
                {[
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200",
                  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
                  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200"
                ].map((img, i) => (
                  <div key={i} className="w-24 h-24 rounded-full border-4 border-[#F2F0ED] overflow-hidden z-10">
                    <img src={img} alt="Doctor" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              
              <p className="text-[#6B3A22] mb-8">
                Programs developed with industry specialists who have decades of experience with weight loss
              </p>
              
              <a href="https://getwellvia.com/" className="block w-full bg-black text-white font-bold text-center py-4 rounded-full hover:bg-gray-800 transition-colors">
                Get started
              </a>
            </div>

            {/* Other Features */}
            <div className="flex flex-col gap-6 h-full">
              <div className="bg-[#E8C48F]/20 rounded-[2rem] p-8 border border-[#E5E0D5] flex flex-col justify-center flex-1">
                <h3 className="text-2xl font-serif font-medium text-[#7A3E1D] mb-4">Doctor-trusted treatment plans</h3>
                <p className="text-[#6B3A22]">Compounded GLP-1s and Oral Medication Kits tailored to your unique goals</p>
              </div>
              <div className="bg-[#9C5A3C]/10 rounded-[2rem] p-8 border border-[#E5E0D5] flex flex-col justify-center flex-1">
                <h3 className="text-2xl font-serif font-medium text-[#7A3E1D] mb-4">Focused on all of you</h3>
                <p className="text-[#6B3A22]">360° care including nutritional principles, behavioral programs, and custom lessons</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#1A1A1A] mb-12">
            How it works
          </h2>

          <div className="space-y-12 max-w-3xl">
            <div className="flex gap-6 items-start">
              <div className="shrink-0">
                <div className="w-12 h-12 relative">
                   <MessageSquareText size={48} className="text-[#F4B765] fill-[#F4B765]/20" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Medical intake</h3>
                <p className="text-[#6B3A22] leading-relaxed">
                  Answer some questions about your health history, lifestyle, and goals, 100% online.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="shrink-0">
                <div className="w-12 h-12 relative">
                   <ClipboardCheck size={48} className="text-[#F4B765] fill-[#F4B765]/20" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Provider evaluation</h3>
                <p className="text-[#6B3A22] leading-relaxed">
                  A medical professional will review your intake and determine what's right for you.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="shrink-0">
                <div className="w-12 h-12 relative">
                   <FileText size={48} className="text-[#F4B765] fill-[#F4B765]/20" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Personalized plan</h3>
                <p className="text-[#6B3A22] leading-relaxed">
                  If prescribed, you'll get a personalized plan designed to work for you.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="shrink-0">
                <div className="w-12 h-12 relative">
                   <MessageCircle size={48} className="text-[#F4B765] fill-[#F4B765]/20" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Ongoing support</h3>
                <p className="text-[#6B3A22] leading-relaxed">
                  Get unlimited online access to follow-ups, adjustments, and answers to questions.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <a href="https://getwellvia.com/" className="block w-full md:w-auto md:inline-block px-12 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-colors text-center">
              Get started today
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F9F7F2] border-t border-[#E5E0D5] py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="col-span-1">
              <img src="/images/wellvia-logo.png" alt="Wellvia" className="h-8 object-contain" />
            </div>
            <div>
              <h4 className="font-bold mb-4">Learn</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Medical Experts</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Login</a></li>
              </ul>
            </div>
          </div>
          <div className="text-[10px] text-gray-500 space-y-2 border-t border-[#E5E0D5] pt-8">
            <p>IMPORTANT SAFETY INFORMATION: Prescription products require an online consultation with a healthcare provider who will determine if a prescription is appropriate. Benefits and risks of this medication should be discussed with your healthcare provider.</p>
            <p>&copy; {new Date().getFullYear()} Wellvia Health. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-bold text-lg">{question}</span>
        {isOpen ? <ChevronUp className="text-green-500" /> : <ChevronDown className="text-gray-500" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
