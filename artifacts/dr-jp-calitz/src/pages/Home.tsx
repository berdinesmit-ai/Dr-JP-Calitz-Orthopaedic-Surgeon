import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown, GraduationCap, Building2, Award, Activity, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/SEO";
import foto3 from "@assets/foto_3_1778748355278.jpg";
import foto4 from "@assets/foto_4_1778748355279.jpg";
import printHand from "@assets/06-Hand_3-4-Ratio_1778748790962.jpg";
import printKneeJoint from "@assets/07-Knee-Joint_1-1-Ratio_1778748790964.jpg";
import printPelvis from "@assets/08-Pelvis_1-1-Ratio_1778748790965.jpg";
import printKneeJoints from "@assets/17-Knee-Joints_1-1-Ratio_1778748790983.jpg";
import printScapula from "@assets/10-Scapula_1-1-Ratio_1778748790968.jpg";
import printSpine from "@assets/14-Spine-Front_1-1-Ratio_1778748790972.jpg";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Home() {
  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Orthopaedic Surgeon in Pretoria | Dr JP Calitz"
        description="Expert care for fractures, joint replacement, sports injuries, and minimally invasive hip surgery — at Netcare Montana Hospital."
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Practice reception photo as hero background */}
        <img
          src={foto3}
          alt="Dr JP Calitz practice reception at Netcare Montana Hospital"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
        {/* Warm dark overlay */}
        <div className="absolute inset-0 bg-[#2C2825]/68 z-0"></div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } }
            }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.p 
              variants={fadeIn}
              className="label-text text-[#C4A882] tracking-widest text-sm md:text-base font-medium"
            >
              Dr Jean-Pierre Calitz
            </motion.p>
            <motion.h1 
              variants={fadeIn}
              className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight"
            >
              Specialist Orthopaedic<br />Surgeon in Pretoria
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed"
            >
              Expert care for fractures, joint replacement, sports injuries, and minimally invasive hip surgery — at Netcare Montana Hospital.
            </motion.p>
            <motion.div 
              variants={fadeIn}
              className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 w-full sm:w-auto text-base px-8 h-12">
                  Book an Appointment
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white/10 w-full sm:w-auto text-base px-8 h-12 bg-transparent">
                  View Our Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center text-center">
            <div className="flex flex-col items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#C4A882]" />
              <span className="text-sm font-medium text-foreground/80">FC Ortho (SA) 2024</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Building2 className="w-6 h-6 text-[#C4A882]" />
              <span className="text-sm font-medium text-foreground/80">Netcare Montana Hospital</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award className="w-6 h-6 text-[#C4A882]" />
              <span className="text-sm font-medium text-foreground/80">SAOA Member</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Activity className="w-6 h-6 text-[#C4A882]" />
              <span className="text-sm font-medium text-foreground/80">Direct Anterior Hip Approach (DAA)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl heading-ruled">Areas of Expertise</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Trauma & Fracture Management", desc: "Surgical and non-surgical care for adult and paediatric fractures, dislocations, and soft tissue injuries.", print: printHand },
              { title: "Joint Replacement Surgery", desc: "Primary hip, knee, and shoulder replacement using modern implants and techniques to restore mobility and function.", print: printKneeJoint },
              { title: "Minimally Invasive Hip Surgery", desc: "Specialised hip replacement via the direct anterior approach (DAA) and bikini incision for faster recovery with less disruption.", print: printPelvis },
              { title: "Sports Injuries", desc: "Diagnosis and treatment of ligament, tendon, and cartilage injuries with a goal of safe return to sport.", print: printKneeJoints },
              { title: "Arthroscopic Surgery", desc: "Minimally invasive knee and shoulder arthroscopy refined through advanced international training.", print: printScapula },
              { title: "Degenerative & Arthritic Conditions", desc: "Structured, evidence-based management from conservative care through to surgical intervention.", print: printSpine }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
                className="group relative p-8 rounded-lg bg-card border-l-4 border-[#C4A882] shadow-[var(--shadow-warm)] hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <img
                  src={service.print}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-28 h-28 object-contain opacity-[0.08] pointer-events-none select-none translate-x-2 translate-y-2"
                />
                <h3 className="text-xl font-serif text-[#9C8B7A] mb-4">{service.title}</h3>
                <p className="text-foreground/80 leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>
                <Link href="/services" className="text-primary font-medium hover:text-primary/80 inline-flex items-center gap-2 group-hover:gap-3 transition-all mt-auto w-fit">
                  Learn More <span className="text-lg">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="relative aspect-[3/4] lg:aspect-square rounded-2xl overflow-hidden shadow-[var(--shadow-warm)]"
            >
              <img
                src={foto4}
                alt="Dr JP Calitz consulting rooms interior"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-serif text-[#9C8B7A] mb-6 relative inline-block">
                  Meet Dr JP Calitz
                  <span className="absolute -bottom-2 left-0 w-16 h-[1px] bg-border"></span>
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Dr Jean-Pierre (JP) Calitz is a fellowship-trained Orthopaedic Surgeon based in Pretoria, practising at Netcare Montana Hospital. 
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed mt-4">
                  He holds the FC Ortho SA from the College of Orthopaedic Surgeons of South Africa (2024) and specialises in trauma, joint replacement, sports injuries, and minimally invasive hip surgery. His approach is grounded in clear communication, evidence-based treatment, and genuinely patient-centred care.
                </p>
              </div>
              
              <Link href="/about">
                <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90">
                  Meet Dr Calitz →
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Affiliations Strip */}
      <section className="py-16 bg-background border-y border-border">
        <div className="container mx-auto px-4 text-center">
          <h3 className="label-text text-sm text-[#9C8B7A] mb-8">Professional Memberships & Affiliations</h3>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            {['CMSA', 'SAOA', 'SAAS', 'HPCSA', 'Netcare Montana Hospital'].map((affiliation) => (
              <span key={affiliation} className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground/70 bg-card shadow-sm">
                {affiliation}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="py-24 bg-[#2C2825] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-serif text-[#C4A882]">Ready to Book a Consultation?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-white/10 text-white/80">
              <div>
                <p className="font-semibold text-white mb-2">Location</p>
                <p className="text-sm">Netcare Montana Hospital<br/>Pretoria</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Contact</p>
                <p className="text-sm">012 885 1818<br/>drjpcalitz.ortho@gmail.com</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Hours</p>
                <p className="text-sm">Mon-Thu: 08:00 - 16:30<br/>Fri: 08:00 - 13:00</p>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 h-14 px-10 text-lg">
                  Get in Touch →
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
