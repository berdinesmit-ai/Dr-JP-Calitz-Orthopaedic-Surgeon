import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/SEO";
import { FileText, Clock, Phone, AlertCircle, Download } from "lucide-react";
import { printPatientChecklist } from "@/lib/printChecklist";

const faqs = [
  {
    question: "What should I bring to my first consultation?",
    answer: "Please bring your Identity Document (ID), your Medical Aid card, and any previous imaging (X-rays, MRI, or CT scans) that may be relevant to your condition."
  },
  {
    question: "How do I schedule or reschedule an appointment?",
    answer: "You are welcome to contact the practice by phone at 012 885 1818 or 068 919 5478 during office hours. WhatsApp messages are also welcome during office hours."
  },
  {
    question: "What payment methods are accepted?",
    answer: "Consultation fees may be settled by cash or card. A point-of-sales machine is available at the practice. Patients with medical aid are welcome — please bring your medical aid card."
  },
  {
    question: "Is there a cancellation policy?",
    answer: "Please contact the practice as early as possible if you are unable to attend your scheduled appointment. Timely notice allows the practice to assist other patients who may be waiting for care."
  },
  {
    question: "Are virtual consultations available?",
    answer: "Virtual consultations are not currently offered. In-person consultations are preferred to allow Dr Calitz to conduct a thorough clinical examination and, where necessary, arrange same-session imaging."
  },
  {
    question: "What do I do in an emergency?",
    answer: "For any orthopaedic emergency, please proceed directly to the Emergency Department at Netcare Montana Hospital, where you will receive immediate clinical assessment and care."
  },
  {
    question: "What are your operating hours?",
    answer: "Monday: 08:00–16:00 | Tuesday & Wednesday: 08:00–16:30 | Thursday: 08:00–16:00 | Friday: 08:00–13:00"
  }
];

export default function FAQs() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <SEO 
        title="Orthopaedic FAQs | Dr JP Calitz – Pretoria"
        description="Frequently asked questions about appointments, consultations, and care with Dr JP Calitz, Orthopaedic Surgeon in Pretoria."
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#9C8B7A] mb-6 heading-ruled">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Below you will find answers to the most common questions patients have before their first consultation with Dr JP Calitz. If your question is not listed, please don't hesitate to contact the practice directly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqs.map((faq, i) => (
                  <AccordionItem 
                    key={i} 
                    value={`item-${i}`}
                    className="bg-card border border-border px-6 rounded-lg shadow-sm"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary py-4 text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/80 text-base leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1"
            >
              <div className="bg-[#F2EFEB] p-8 rounded-2xl border-t-4 border-[#C4A882] shadow-[var(--shadow-warm)] space-y-8 sticky top-32">
                <h3 className="text-2xl font-serif text-[#9C8B7A]">Before Your First Visit</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <FileText className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">What to Bring</h4>
                      <p className="text-sm text-foreground/80">ID Document, Medical Aid Card, and any previous relevant imaging (X-rays/MRI).</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Operating Hours</h4>
                      <p className="text-sm text-foreground/80">
                        Mon-Thu: 08:00 - 16:30<br/>
                        Fri: 08:00 - 13:00
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 text-primary shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">WhatsApp</h4>
                      <p className="text-sm text-foreground/80">Available for inquiries during standard office hours.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 bg-white rounded-lg border border-border">
                    <AlertCircle className="w-6 h-6 text-[#B07A8A] shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Emergencies</h4>
                      <p className="text-sm text-foreground/80">Please proceed directly to Netcare Montana Hospital Emergency Department.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex flex-col gap-3">
                  <Button
                    onClick={printPatientChecklist}
                    className="w-full rounded-full bg-[#2C2825] text-white hover:bg-[#3A3530] gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Patient Checklist
                  </Button>
                  <Link href="/contact">
                    <Button className="w-full rounded-full bg-primary text-white hover:bg-primary/90">
                      Contact us
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button variant="outline" className="w-full rounded-full bg-transparent border-primary text-primary hover:bg-primary/5">
                      Browse our services
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
