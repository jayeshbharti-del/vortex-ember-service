import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Footer({ footerLinks, brandName, contactInfo, socialLinks }) {
  const defaultFooterLinks = [
    { label: 'Home', route: '/' },
    { label: 'Menu', route: '/menu' },
    { label: 'About', route: '/about' },
    { label: 'Reserve', route: '/reservation' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Testimonials', route: '/testimonials' }
  ];

  const defaultContactInfo = {
    address: '123 Ocean Drive, Coastal Bay',
    phone: '+1 (555) 234-5678',
    email: 'hello@azurecatch.com',
    hours: 'Mon-Sun: 11AM - 10PM'
  };

  const defaultSocialLinks = [
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'Facebook', icon: 'Facebook', url: '#' },
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'Youtube', icon: 'Youtube', url: '#' }
  ];

  const links = footerLinks || defaultFooterLinks;
  const brand = brandName || 'Azure Catch';
  const contact = contactInfo || defaultContactInfo;
  const socials = socialLinks || defaultSocialLinks;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden font-['Inter',sans-serif]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#224E73] via-[#224E73]/90 to-[#224E73]/80" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#6DD5ED]/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute -bottom-10 right-0 w-80 h-80 bg-[#CBF2FF]/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
        <div className="absolute top-10 left-1/2 w-64 h-64 bg-[#6DD5ED]/10 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 backdrop-blur-xl bg-white/5 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="space-y-6">
              <Link 
                to="/" 
                className="inline-block text-3xl md:text-4xl font-['Playfair_Display',serif] font-bold text-[#EFF7FA] tracking-tight hover:text-[#CBF2FF] transition-colors duration-300"
              >
                {brand}
              </Link>
              <p className="text-[#EFF7FA]/80 text-sm leading-relaxed max-w-xs">
                An ethereal dining experience where the freshest catch meets coastal elegance. Perfect for romantic evenings and special celebrations.
              </p>
              <div className="flex items-center gap-4">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="group relative w-11 h-11 flex items-center justify-center rounded-full backdrop-blur-md bg-white/10 border border-white/20 hover:bg-[#6DD5ED]/30 hover:border-[#6DD5ED]/50 transition-all duration-300 hover:scale-110 active:scale-95"
                    aria-label={social.name}
                  >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6DD5ED]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Icon name={social.icon} className="w-5 h-5 text-[#EFF7FA] group-hover:text-[#CBF2FF] transition-colors duration-300 relative z-10" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-['Playfair_Display',serif] font-semibold text-[#EFF7FA]">
                Quick Links
              </h3>
              <nav className="flex flex-col space-y-3">
                {links.map((link, index) => (
                  <Link
                    key={index}
                    to={link.route}
                    className="text-[#EFF7FA]/70 hover:text-[#CBF2FF] transition-colors duration-300 text-sm w-fit relative group"
                  >
                    <span>{link.label}</span>
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] group-hover:w-full transition-all duration-300" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-['Playfair_Display',serif] font-semibold text-[#EFF7FA]">
                Contact Us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 group">
                  <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full backdrop-blur-md bg-white/10 border border-white/20 group-hover:bg-[#6DD5ED]/20 transition-colors duration-300">
                    <Icon name="MapPin" className="w-4 h-4 text-[#6DD5ED]" />
                  </div>
                  <p className="text-[#EFF7FA]/70 text-sm leading-relaxed pt-1.5">
                    {contact.address}
                  </p>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full backdrop-blur-md bg-white/10 border border-white/20 group-hover:bg-[#6DD5ED]/20 transition-colors duration-300">
                    <Icon name="Phone" className="w-4 h-4 text-[#6DD5ED]" />
                  </div>
                  <a 
                    href={`tel:${contact.phone}`} 
                    className="text-[#EFF7FA]/70 hover:text-[#CBF2FF] transition-colors duration-300 text-sm pt-1.5"
                  >
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3 group">
                  <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full backdrop-blur-md bg-white/10 border border-white/20 group-hover:bg-[#6DD5ED]/20 transition-colors duration-300">
                    <Icon name="Mail" className="w-4 h-4 text-[#6DD5ED]" />
                  </div>
                  <a 
                    href={`mailto:${contact.email}`} 
                    className="text-[#EFF7FA]/70 hover:text-[#CBF2FF] transition-colors duration-300 text-sm pt-1.5"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-['Playfair_Display',serif] font-semibold text-[#EFF7FA]">
                Opening Hours
              </h3>
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <Icon name="Clock" className="w-5 h-5 text-[#6DD5ED]" />
                  <span className="text-[#EFF7FA]/80 text-sm">{contact.hours}</span>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#EFF7FA]/60">Lunch</span>
                    <span className="text-[#EFF7FA]/80">11:00 AM - 3:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#EFF7FA]/60">Dinner</span>
                    <span className="text-[#EFF7FA]/80">5:00 PM - 10:00 PM</span>
                  </div>
                </div>
                <Link 
                  to="/reservation"
                  className="group flex items-center justify-center gap-2 w-full py-3 mt-2 rounded-full backdrop-blur-md bg-gradient-to-r from-[#6DD5ED]/20 to-[#CBF2FF]/20 border border-[#6DD5ED]/30 text-[#EFF7FA] text-sm font-medium hover:from-[#6DD5ED]/40 hover:to-[#CBF2FF]/40 hover:border-[#6DD5ED]/50 transition-all duration-300 active:scale-95"
                >
                  <Icon name="Calendar" className="w-4 h-4" />
                  <span>Reserve a Table</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-[#EFF7FA]/50 text-sm text-center md:text-left">
                © {currentYear} {brand}. All rights reserved. Crafted with love for the sea.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-[#EFF7FA]/50 hover:text-[#CBF2FF] text-xs transition-colors duration-300">
                  Privacy Policy
                </a>
                <span className="text-[#EFF7FA]/30">|</span>
                <a href="#" className="text-[#EFF7FA]/50 hover:text-[#CBF2FF] text-xs transition-colors duration-300">
                  Terms of Service
                </a>
                <span className="text-[#EFF7FA]/30">|</span>
                <a href="#" className="text-[#EFF7FA]/50 hover:text-[#CBF2FF] text-xs transition-colors duration-300">
                  Accessibility
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#224E73] via-[#6DD5ED] to-[#CBF2FF]" />
    </footer>
  );
}

export default Footer;