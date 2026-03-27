import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-deep-black border-t border-white/10 pt-20 pb-10 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-red/5 rounded-full blur-[120px] -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-neon-red rounded-lg flex items-center justify-center font-bold text-xl skew-x-12">
                <span className="-skew-x-12">3B</span>
              </div>
              <span className="font-orbitron font-bold text-xl tracking-tighter">
                PERFORMANCE <span className="text-neon-red">TUNING</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium ECU remapping and chip tuning file service for workshops and enthusiasts worldwide. Unleash your engine&apos;s true potential.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/share/1C1uvN8EHe/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-lg transition-all duration-300">
                <FaFacebook size={18} />
              </a>
              <a href="https://www.instagram.com/3bperformance?igsh=MzJ1cnduaWZwMW1z" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-lg transition-all duration-300">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-lg transition-all duration-300">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-lg transition-all duration-300">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-orbitron text-white mb-6">Services</h4>
            <ul className="space-y-4">
              {["Stage 1 tuning", "Stage 2 & 3", "DSG/TCU Tuning", "DPF/EGR Remove", "Pop & Bang", "AdBlue Solutions"].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-white mb-6">Marketplace</h4>
            <ul className="space-y-4">
              {["Vehicle Catalog", "Tuning Tools", "Pricing", "Support Ticket", "API Documentation", "Bulk Discounts"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="text-neon-red shrink-0" size={18} />
                <span>India - Global File Service Center</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="text-neon-red shrink-0" size={18} />
                <a href="tel:+919110261818" className="hover:text-white transition-colors">+91 9110261818</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="text-neon-red shrink-0" size={18} />
                <a href="mailto:3bperformancetuning@gmail.com" className="hover:text-white transition-colors">3bperformancetuning@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} 3B Performance Tuning. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
