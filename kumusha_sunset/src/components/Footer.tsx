import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";
import kumushLogo from "@/assets/kumusha-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img src={kumushLogo} alt="Kumusha Resort" className="h-16 w-16 object-contain" />
              <div>
                <h3 className="font-montserrat font-bold text-lg">KUMUSHA</h3>
                <p className="text-xs text-secondary-foreground/80">Garden & Resort</p>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Experience authentic African adventure and relaxation in Ruwa, Zimbabwe.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-primary/20 hover:bg-primary p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="bg-primary/20 hover:bg-primary p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="bg-primary/20 hover:bg-primary p-2 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#activities" className="hover:text-primary transition-colors">
                  Activities
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-primary transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h4 className="font-montserrat font-bold text-lg mb-4">Activities</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-primary transition-colors cursor-pointer">Game Viewing</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Horse Riding</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Zipline</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Quad Bike</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Paintball</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                <span>+263 71 900 7757</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <span>info@kumusharesort.co.zw</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/20 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/70">
            © {currentYear} Kumusha Garden & Resort. All rights reserved. | Ruwa, Zimbabwe
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
