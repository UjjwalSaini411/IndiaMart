import { project } from "../data/project";

export default function Footer() {
  return (
    <footer className="bg-[#050507] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 text-accent">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M12 10L6 22H18L12 10Z" fill="currentColor" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                India Worldmart
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {project.heroDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#vision" className="text-white/50 hover:text-accent transition-colors text-sm">The Vision</a></li>
              <li><a href="#location" className="text-white/50 hover:text-accent transition-colors text-sm">Strategic Location</a></li>
              <li><a href="#investment" className="text-white/50 hover:text-accent transition-colors text-sm">Investment</a></li>
              <li><a href="#contact" className="text-white/50 hover:text-accent transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-white/50 text-sm flex gap-3">
                <span className="text-accent flex-shrink-0">📍</span>
                {project.contactInfo.address}
              </li>
              <li className="flex gap-3">
                <span className="text-accent flex-shrink-0">📞</span>
                <a href={`tel:${project.contactInfo.phone}`} className="text-white/50 hover:text-accent transition-colors text-sm">
                  {project.contactInfo.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-accent flex-shrink-0">💬</span>
                <a href={`https://wa.me/${project.contactInfo.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-accent transition-colors text-sm">
                  {project.contactInfo.whatsapp}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-accent flex-shrink-0">✉️</span>
                <a href={`mailto:${project.contactInfo.email}`} className="text-white/50 hover:text-accent transition-colors text-sm">
                  {project.contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Stay Updated</h4>
            <p className="text-white/50 text-sm mb-4">Register your interest to receive an exclusive project brochure and investment details.</p>
            <form className="flex group relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-l-md px-4 py-3 text-sm flex-grow focus:outline-none focus:border-accent text-white placeholder:text-white/30 transition-colors"
                required
              />
              <button 
                type="submit" 
                className="bg-white/10 border-y border-r border-white/10 rounded-r-md px-4 text-accent group-hover:bg-accent group-hover:text-black transition-colors"
                aria-label="Submit"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} India Worldmart. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-white transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white transition-colors text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
