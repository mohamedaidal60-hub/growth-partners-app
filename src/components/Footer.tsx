import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-vertecho.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="VertEcho" className="h-[120px] w-[120px]" />
              <span className="text-xl font-heading font-bold text-primary-foreground">VertEcho</span>
            </div>
            <p className="text-primary-foreground/60 max-w-sm leading-relaxed">
              Spécialistes des énergies renouvelables en France. Nous accompagnons les particuliers 
              dans leurs projets de rénovation énergétique pour un habitat plus performant.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/60">
              <li><a href="#services" className="hover:text-primary transition-colors">Panneaux Photovoltaïques</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Pompe à Chaleur</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Isolation Extérieure</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Isolation des Combles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-primary-foreground/60">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>01 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>contact@vertecho.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>France entière</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} VertEcho. Tous droits réservés. Certification RGE.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
