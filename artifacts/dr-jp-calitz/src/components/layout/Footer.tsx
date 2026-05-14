import { Link } from "wouter";
import logoPath from "/logo.png";

export function Footer() {
  return (
    <footer className="bg-[#2C2825] text-[#FAF9F7] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Info */}
          <div className="space-y-6">
            <div className="inline-block bg-[#FAF9F7] rounded-lg px-4 py-3">
              <img 
                src={logoPath} 
                alt="Dr JP Calitz Logo" 
                className="w-[150px] h-auto object-contain" 
              />
            </div>
            <div className="space-y-3 text-sm text-[#FAF9F7]/80">
              <p>
                Suite 1, Ground Floor, Consultation Block G<br />
                Netcare Montana Hospital<br />
                c/o Rooibos & Dr Swanepoel Road<br />
                Montana Park, Pretoria, 0159
              </p>
              <div className="pt-2 space-y-1">
                <p>
                  <a href="tel:0128851818" className="hover:text-primary transition-colors">012 885 1818</a> /{" "}
                  <a href="tel:0689195478" className="hover:text-primary transition-colors">068 919 5478</a>
                </p>
                <p>
                  <a href="mailto:drjpcalitz.ortho@gmail.com" className="hover:text-primary transition-colors">
                    drjpcalitz.ortho@gmail.com
                  </a>
                </p>
                <p className="pt-2 text-primary text-xs">WhatsApp available during office hours</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-text text-sm font-semibold mb-6 text-[#C4A882]">Quick Links</h4>
            <ul className="space-y-3 text-sm text-[#FAF9F7]/80">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/faqs" className="hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="label-text text-sm font-semibold mb-6 text-[#C4A882]">Operating Hours</h4>
            <ul className="space-y-3 text-sm text-[#FAF9F7]/80">
              <li className="flex justify-between">
                <span>Mon – Thu</span>
                <span>08:00 – 16:30</span>
              </li>
              <li className="flex justify-between">
                <span>Friday</span>
                <span>08:00 – 13:00</span>
              </li>
              <li className="flex justify-between text-[#FAF9F7]/50">
                <span>Weekends</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="label-text text-sm font-semibold mb-6 text-[#C4A882]">Location</h4>
            <div className="w-full h-[150px] rounded-md overflow-hidden opacity-90 hover:opacity-100 transition-opacity">
              <iframe 
                src="https://maps.google.com/maps?q=Netcare+Montana+Hospital+Pretoria&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Netcare Montana Hospital Map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#FAF9F7]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#FAF9F7]/50">
          <p>© 2026 Dr JP Calitz Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Disclaimer</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">POPIA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
