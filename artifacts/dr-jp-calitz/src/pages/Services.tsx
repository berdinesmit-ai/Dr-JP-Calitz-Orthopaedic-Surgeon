import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Activity, Bone, Scissors, PersonStanding, Move, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/SEO";
import foto2 from "@assets/foto_2_1778748355277.jpg";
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

const services = [
  {
    id: "trauma",
    title: "Trauma & Fracture Management",
    icon: <Bone className="w-8 h-8" />,
    print: printHand,
    printAlt: "Watercolour anatomical illustration of hand bones",
    intro: "Dr Calitz has extensive experience in the surgical and non-surgical management of acute orthopaedic trauma across all age groups. This includes complex fracture fixation, dislocations, and soft tissue injuries in both adults and children. Paediatric orthopaedic injuries require specialised consideration of growth plates and developing anatomy — areas in which Dr Calitz is trained and experienced.",
    bullets: [
      "Complex fracture fixation (upper and lower limb)",
      "Paediatric fracture management",
      "Dislocations and soft tissue injuries",
      "Post-traumatic rehabilitation coordination"
    ]
  },
  {
    id: "joint-replacement",
    title: "Joint Replacement Surgery",
    icon: <PersonStanding className="w-8 h-8" />,
    print: printKneeJoint,
    printAlt: "Watercolour anatomical illustration of knee joint",
    intro: "Dr Calitz performs primary joint replacement surgery of the hip, knee, and shoulder. Using modern implants and surgical techniques, joint replacement aims to relieve pain, restore mobility, and return patients to the activities they value most.",
    bullets: [
      "Total Hip Replacement",
      "Total & Partial Knee Replacement",
      "Shoulder Replacement"
    ]
  },
  {
    id: "minimally-invasive",
    title: "Minimally Invasive Hip Replacement",
    icon: <Scissors className="w-8 h-8" />,
    print: printPelvis,
    printAlt: "Watercolour anatomical illustration of pelvis",
    intro: "Dr Calitz has a special interest and dedicated training in minimally invasive hip replacement surgery. The direct anterior approach (DAA) and bikini incision technique offer access to the hip joint without cutting through major muscle groups — resulting in reduced post-operative pain, lower risk of dislocation, and an accelerated return to daily activities.",
    bullets: [
      "Direct Anterior Approach (DAA)",
      "Bikini incision technique",
      "Reduced soft tissue disruption",
      "Faster rehabilitation and earlier weight-bearing"
    ]
  },
  {
    id: "sports-injuries",
    title: "Sports Injuries",
    icon: <Activity className="w-8 h-8" />,
    print: printKneeJoints,
    printAlt: "Watercolour anatomical illustration of knee joints",
    intro: "Sport and physical activity are central to a healthy lifestyle — and when injuries occur, expert diagnosis and timely treatment make all the difference. Dr Calitz manages a broad spectrum of sports-related orthopaedic conditions with the goal of a safe, complete return to activity and sport.",
    bullets: [
      "Ligament injuries (ACL, PCL, MCL)",
      "Rotator cuff tears and shoulder instability",
      "Meniscal injuries",
      "Overuse and tendon conditions",
      "Return-to-sport rehabilitation planning"
    ]
  },
  {
    id: "arthroscopic",
    title: "Arthroscopic Surgery",
    icon: <Move className="w-8 h-8" />,
    print: printScapula,
    printAlt: "Watercolour anatomical illustration of scapula",
    intro: "Arthroscopy is a minimally invasive surgical technique used to examine and treat problems within a joint through small incisions. Dr Calitz has received advanced arthroscopy training in Europe and Turkey, and performs both knee and shoulder arthroscopic procedures.",
    bullets: [
      "Knee arthroscopy (meniscal repair, ligament reconstruction, cartilage procedures)",
      "Shoulder arthroscopy (rotator cuff repair, labral repair, subacromial decompression)"
    ]
  },
  {
    id: "degenerative",
    title: "Degenerative & Arthritic Conditions",
    icon: <HeartPulse className="w-8 h-8" />,
    print: printSpine,
    printAlt: "Watercolour anatomical illustration of spine",
    intro: "Degenerative joint conditions such as osteoarthritis are among the most common causes of pain and reduced mobility in adults. Dr Calitz provides a structured, stepwise approach to management — beginning with conservative options and progressing to surgical intervention when clinically indicated.",
    bullets: [
      "Osteoarthritis of the hip, knee, and shoulder",
      "Joint infiltrations and conservative management",
      "Surgical intervention when non-surgical options are exhausted"
    ]
  }
];

export default function Services() {
  const [activeId, setActiveId] = useState<string>(services[0].id);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    services.forEach(s => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(s.id); },
        { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <SEO 
        title="Orthopaedic Services in Pretoria | Dr JP Calitz"
        description="Comprehensive orthopaedic services including minimally invasive hip surgery, trauma management, and sports injuries."
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#9C8B7A] mb-6">
              Orthopaedic Services in Pretoria
            </h1>
            <p className="text-lg text-foreground/80 leading-relaxed">
              At Dr JP Calitz Inc, we offer a comprehensive range of orthopaedic services underpinned by fellowship-level surgical training, advanced international experience, and a commitment to evidence-based practice. From managing acute injuries to performing complex reconstructive procedures, patients at Netcare Montana Hospital receive specialist care tailored to their condition, lifestyle, and goals.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-warm)] aspect-[4/3]"
          >
            <img
              src={foto2}
              alt="Dr JP Calitz practice reception area"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#2C2825]/20 to-transparent"></div>
          </motion.div>
        </div>

        {/* Mobile / tablet: horizontal pill strip */}
        <div className="xl:hidden max-w-5xl mx-auto mb-10 -mt-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {services.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`shrink-0 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeId === s.id
                    ? "bg-primary border-primary text-white shadow-sm"
                    : "border-[#C4A882] text-[#9C8B7A] hover:bg-[#C4A882]/10"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto flex gap-12 items-start">
          {/* Desktop sticky sidebar */}
          <aside className="hidden xl:block w-56 shrink-0">
            <div className="sticky top-28 space-y-1">
              <p className="label-text text-xs text-[#C4A882] mb-4 tracking-widest uppercase">Services</p>
              {services.map(s => {
                const isActive = activeId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-left flex items-start gap-2.5 py-2.5 px-3 rounded-lg text-sm transition-all duration-200 leading-snug ${
                      isActive
                        ? "bg-[#F2EFEB] text-primary font-semibold"
                        : "text-foreground/60 hover:text-[#9C8B7A] hover:bg-[#F2EFEB]/60"
                    }`}
                  >
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200 ${
                      isActive ? "bg-primary scale-125" : "bg-[#C4A882] opacity-50"
                    }`}></span>
                    {s.title}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="flex-1 space-y-16">
          {services.map((service, index) => (
            <motion.section
              key={service.id}
              id={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } }
              }}
              className="bg-card rounded-2xl shadow-[var(--shadow-warm)] border-t-4 border-[#C4A882] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-0">
                <div className="p-8 md:p-12 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="shrink-0 p-3 bg-background rounded-full text-primary border border-border">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-serif text-[#9C8B7A]">
                      {service.title}
                    </h2>
                  </div>
                  <div className="border-t border-border/40 pt-6 space-y-6">
                    <p className="text-lg text-foreground/80 leading-relaxed">
                      {service.intro}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {service.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3 text-foreground/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2"></span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="hidden lg:flex items-center justify-center bg-[#F2EFEB] border-l border-[#D4CECA] p-8">
                  <img
                    src={service.print}
                    alt={service.printAlt}
                    className="max-h-[220px] w-auto object-contain drop-shadow-md"
                  />
                </div>
              </div>
            </motion.section>
          ))}
          </div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="max-w-4xl mx-auto mt-24 text-center p-12 bg-[#2C2825] rounded-2xl text-white shadow-xl"
        >
          <h3 className="text-3xl font-serif text-[#C4A882] mb-6">Take the Next Step Towards Recovery</h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
            Schedule a consultation with Dr Calitz to discuss your condition and explore the best treatment options tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 h-14 px-8 text-base w-full sm:w-auto">
                Book a Consultation
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="rounded-full border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base bg-transparent w-full sm:w-auto">
                Meet Dr Calitz
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
