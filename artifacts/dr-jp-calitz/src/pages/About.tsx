import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, GraduationCap, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/SEO";
import foto1 from "@assets/foto_1_1778748355271.jpg";
import printSideFoot from "@assets/04-Side-Foot_1-1-Ratio_1778748790954.jpg";
import printKneeJoint from "@assets/07-Knee-Joint_1-1-Ratio_1778748790964.jpg";
import printPelvis from "@assets/08-Pelvis_1-1-Ratio_1778748790965.jpg";
import printScapula from "@assets/10-Scapula_1-1-Ratio_1778748790968.jpg";
import printSpineSide from "@assets/16-Spine-Side_2-3-Ratio_1778748790981.jpg";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <SEO 
        title="About Dr JP Calitz | Orthopaedic Surgeon Pretoria"
        description="Learn more about Dr Jean-Pierre Calitz, a fellowship-trained Orthopaedic Surgeon specialising in minimally invasive hip surgery and trauma."
      />

      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#9C8B7A] mb-6">
            About Dr JP Calitz <br className="hidden md:block" />
            <span className="text-2xl md:text-3xl font-light text-foreground/70">Orthopaedic Surgeon, Pretoria</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 max-w-6xl mx-auto">
          {/* Left Column: Image */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="lg:col-span-5"
          >
            <div className="sticky top-32">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] relative">
                <img
                  src={foto1}
                  alt="Dr JP Calitz practice reception at Netcare Montana Hospital"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
              
              <div className="mt-8 p-6 bg-card rounded-xl border border-border shadow-sm">
                <h3 className="label-text text-sm font-semibold mb-4 text-[#C4A882]">Qualifications</h3>
                <ul className="space-y-4 text-sm text-foreground/80">
                  <li className="flex gap-3">
                    <GraduationCap className="w-5 h-5 text-primary shrink-0" />
                    <span>
                      <strong className="block text-foreground font-medium">MBChB (2012)</strong>
                      University of Pretoria
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <GraduationCap className="w-5 h-5 text-primary shrink-0" />
                    <span>
                      <strong className="block text-foreground font-medium">FC Ortho SA (2024)</strong>
                      College of Orthopaedic Surgeons of South Africa, CMSA
                    </span>
                  </li>
                </ul>

                <h3 className="label-text text-sm font-semibold mt-8 mb-4 text-[#C4A882]">Memberships</h3>
                <div className="flex flex-wrap gap-2">
                  {['CMSA', 'SAOA', 'SAAS', 'HPCSA'].map(badge => (
                    <span key={badge} className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-foreground/70">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="lg:col-span-7 space-y-8"
          >
            <div className="prose prose-lg max-w-none text-foreground/80">
              <p className="lead text-xl text-foreground font-medium mb-6">
                Dr Jean-Pierre (JP) Calitz is a specialist Orthopaedic Surgeon based in Pretoria, practising full-time at Netcare Montana Hospital and Cure Day Montana.
              </p>
              <p>
                He obtained his MBChB from the University of Pretoria in 2012 and was awarded his Fellowship in Orthopaedic Surgery from the College of Orthopaedic Surgeons of South Africa (FC Ortho SA, CMSA) in 2024.
              </p>
              <p>
                Dr Calitz completed his specialist registrar training at Steve Biko Academic Hospital, University of Pretoria, gaining extensive experience in adult and paediatric trauma, general orthopaedics, arthroplasty, and sports-related injuries. His clinical interests include complex fracture management, joint replacement surgery of the hip, knee and shoulder, sports injuries, and arthroscopic procedures.
              </p>
              <p>
                He has a particular focus on minimally invasive hip replacement surgery, including the direct anterior approach (DAA) and bikini incision technique. Dr Calitz regularly attends advanced international surgical workshops and courses — including arthroscopy training in Europe and Turkey, and minimally invasive hip replacement training in Europe — ensuring his practice remains at the forefront of orthopaedic surgery.
              </p>
            </div>

            <div className="py-8 my-8 border-y border-border">
              <h3 className="text-2xl font-serif text-[#9C8B7A] mb-6">Clinical Focus</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Adult & Paediatric Fracture Management",
                  "Joint Replacement: Hip, Knee & Shoulder",
                  "Minimally Invasive Hip Surgery (DAA & Bikini Incision)",
                  "Sports Injuries & Arthroscopy"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Anatomical prints gallery strip — as hung in the practice */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="py-6"
            >
              <p className="label-text text-xs text-[#C4A882] mb-5 tracking-widest uppercase">From the Practice Walls</p>
              <div className="flex items-end gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {[
                  { src: printSideFoot, alt: "Anatomical watercolour — foot bones" },
                  { src: printKneeJoint, alt: "Anatomical watercolour — knee joint" },
                  { src: printPelvis, alt: "Anatomical watercolour — pelvis" },
                  { src: printScapula, alt: "Anatomical watercolour — scapula" },
                  { src: printSpineSide, alt: "Anatomical watercolour — lumbar spine" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="shrink-0 bg-white border border-[#C4B8B0] shadow-[0_6px_20px_rgba(156,139,122,0.18)] rounded-sm p-2.5 flex items-center justify-center"
                    style={{ width: 110, height: 110 }}
                  >
                    <img src={p.src} alt={p.alt} className="max-h-full max-w-full object-contain drop-shadow-sm" />
                  </div>
                ))}
              </div>
            </motion.div>

            <blockquote className="relative p-8 bg-card rounded-r-xl border-l-4 border-primary italic">
              <p className="text-lg text-foreground/90 leading-relaxed mb-4">
                "My approach to patient care is grounded in clear communication, empathy, and a personalised focus. I prioritise understanding each patient's unique needs and ensure that diagnoses and treatment options are explained in an accessible and transparent way. I aim to empower patients to make well-informed decisions about their own care, while consistently delivering evidence-based, high-quality treatment that supports optimal recovery and functional outcomes."
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                "Being responsive and accessible throughout the care journey is equally important to me — so that patients feel informed, supported, and confident at every step."
              </p>
              <footer className="font-semibold text-primary">— Dr JP Calitz</footer>
            </blockquote>

            <div className="prose prose-lg max-w-none text-foreground/80 pt-4">
              <h3 className="text-2xl font-serif text-[#9C8B7A] mb-4">Beyond the Clinic</h3>
              <p>
                Outside of his practice, Dr Calitz leads an active lifestyle — enjoying sport and regular physical training, which gives him meaningful insight into the needs of athletes and physically active patients. He is deeply family-oriented and guided by strong personal values, with a genuine commitment to serving his broader community.
              </p>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 bg-transparent border-primary text-primary hover:bg-primary/5">
                  See Our Services →
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto rounded-full bg-primary text-white hover:bg-primary/90 px-8">
                  Book a Consultation →
                </Button>
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
