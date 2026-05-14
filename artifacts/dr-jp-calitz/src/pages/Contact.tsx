import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
import foto5 from "@assets/foto_5_1778748355280.jpg";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/components/ui/SEO";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name:  values.fullName,
          from_email: values.email,
          phone:      values.phone,
          message:    values.message,
          to_email:   "drjpcalitz.ortho@gmail.com",
        },
        { publicKey: PUBLIC_KEY }
      );
      setIsSuccess(true);
      form.reset();
    } catch {
      toast({
        title: "Sending failed",
        description: "Please try again or call 012 885 1818 directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <SEO 
        title="Contact Dr JP Calitz | Orthopaedic Surgeon, Pretoria – Book Now"
        description="Book a consultation with Dr JP Calitz at Netcare Montana Hospital, Pretoria."
      />

      {/* Practice photo banner */}
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-64 md:h-80 overflow-hidden mb-0 relative"
      >
        <img
          src={foto5}
          alt="Dr JP Calitz waiting room at Netcare Montana Hospital"
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60"></div>
      </motion.div>

      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto pt-10"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#9C8B7A] mb-6">
            Contact Dr JP Calitz <br/>
            <span className="text-2xl md:text-3xl font-light text-foreground/70">Orthopaedic Surgeon, Pretoria</span>
          </h1>
          <p className="text-xl text-foreground/80">
            We look forward to helping you on your road to recovery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Column: Details & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-card p-8 rounded-2xl shadow-[var(--shadow-warm)] border-t-4 border-[#C4A882] space-y-8">
              <div>
                <h3 className="text-2xl font-serif text-[#9C8B7A] mb-6">Practice Details</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Dr JP Calitz Inc</p>
                      <p className="text-foreground/80 leading-relaxed mt-1">
                        Suite 1, Ground Floor, Consultation Block G<br />
                        Netcare Montana Hospital<br />
                        c/o Rooibos & Dr Swanepoel Road<br />
                        Montana Park, Pretoria, 0159
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Phone & WhatsApp</p>
                      <div className="mt-1 space-y-1">
                        <a href="tel:0128851818" className="block text-foreground/80 hover:text-primary transition-colors">012 885 1818</a>
                        <a href="tel:0689195478" className="block text-foreground/80 hover:text-primary transition-colors">068 919 5478</a>
                        <p className="text-sm text-primary mt-2 italic">WhatsApp available during office hours</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <a href="mailto:drjpcalitz.ortho@gmail.com" className="block mt-1 text-foreground/80 hover:text-primary transition-colors">
                        drjpcalitz.ortho@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Operating Hours</p>
                      <ul className="mt-1 space-y-1 text-foreground/80">
                        <li className="flex justify-between w-48"><span>Mon – Thu</span><span>08:00 – 16:30</span></li>
                        <li className="flex justify-between w-48"><span>Friday</span><span>08:00 – 13:00</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-red-50 border border-red-100 rounded-lg flex gap-4 items-start">
                <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-900">In Case of Emergency</h4>
                  <p className="text-sm text-red-800 mt-1">
                    Please proceed directly to the Emergency Department at Netcare Montana Hospital.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[400px] rounded-2xl overflow-hidden shadow-sm border border-border">
              <iframe 
                src="https://maps.google.com/maps?q=Netcare+Montana+Hospital+Pretoria&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Netcare Montana Hospital Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-[#F2EFEB] p-8 md:p-10 rounded-2xl shadow-[var(--shadow-warm)]">
              <h3 className="text-2xl font-serif text-[#9C8B7A] mb-8">Send an Enquiry</h3>

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-[#9C8B7A] mb-2">Enquiry Sent</h4>
                    <p className="text-foreground/70 leading-relaxed">
                      Thank you for reaching out. Dr Calitz's team will be in touch with you shortly.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="rounded-full border-primary text-primary hover:bg-primary/5 mt-2"
                    onClick={() => setIsSuccess(false)}
                  >
                    Send another enquiry
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" className="bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your email" type="email" className="bg-white" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your phone number" type="tel" className="bg-white" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can we help you?" 
                              className="min-h-[150px] bg-white resize-y" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full rounded-full bg-primary text-white hover:bg-primary/90 h-14 text-lg disabled:opacity-60"
                    >
                      {isSubmitting ? "Sending…" : "Submit Enquiry"}
                    </Button>
                  </form>
                </Form>
              )}

              {!isSuccess && (
                <div className="mt-8 text-center pt-8 border-t border-border">
                  <p className="text-foreground/70 mb-4">Not sure what you need?</p>
                  <Link href="/services">
                    <Button variant="link" className="text-primary hover:text-primary/80">
                      View our services before booking →
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
