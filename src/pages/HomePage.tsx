import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Calendar, Shield, Stethoscope, Brain, Heart, Baby,
  Eye, Bone, Star, ArrowRight, CheckCircle2, Users, Clock, Award
} from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const services = [
  { icon: Stethoscope, title: "General Medicine", desc: "Comprehensive primary care for all ages" },
  { icon: Heart, title: "Cardiology", desc: "Advanced heart care and diagnostics" },
  { icon: Brain, title: "Neurology", desc: "Expert brain and nerve treatment" },
  { icon: Baby, title: "Pediatrics", desc: "Specialized care for children" },
  { icon: Eye, title: "Ophthalmology", desc: "Complete eye care services" },
  { icon: Bone, title: "Orthopedics", desc: "Bone, joint, and muscle care" },
];

const stats = [
  { icon: Users, value: "15,000+", label: "Patients Served" },
  { icon: Award, value: "50+", label: "Expert Doctors" },
  { icon: Clock, value: "24/7", label: "Emergency Care" },
  { icon: Star, value: "4.9", label: "Patient Rating" },
];

const testimonials = [
  { name: "Sarah Johnson", role: "Patient", text: "MediCare transformed my healthcare experience. The doctors are incredibly attentive and the booking system is seamless.", rating: 5 },
  { name: "Michael Chen", role: "Patient", text: "I've been coming here for years. The quality of care and professionalism is unmatched. Highly recommended!", rating: 5 },
  { name: "Emily Davis", role: "Patient", text: "The online prescription system saved me so much time. Modern healthcare at its finest.", rating: 5 },
];

const HomePage = () => (
  <div className="flex flex-col">
    {/* Hero Section */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Modern medical facility" className="h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
      <div className="container relative z-10 py-24 md:py-36 lg:py-44">
        <motion.div
          initial="hidden"
          animate="visible"
          className="max-w-2xl space-y-6"
        >
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-sm">
            <Shield className="h-4 w-4" /> Trusted by 15,000+ patients
          </motion.div>
          <motion.h1 variants={fadeUp} custom={1} className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
            Your Health, Our <span className="text-accent">Priority</span>
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-primary-foreground/80 md:text-xl">
            Experience world-class healthcare with compassionate doctors, advanced technology, and seamless appointment booking.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-3">
            <Link to="/doctors">
              <Button size="lg" className="bg-hero-gradient text-primary-foreground shadow-lg hover:opacity-90">
                <Calendar className="mr-2 h-5 w-5" /> Book Appointment
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-border bg-card">
      <div className="container grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:py-14">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <stat.icon className="h-8 w-8 text-primary" />
            <span className="font-display text-2xl font-bold text-foreground md:text-3xl">{stat.value}</span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Services */}
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Our Services</span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Comprehensive Healthcare Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From routine check-ups to specialized treatments, we provide a full spectrum of medical services.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="bg-card py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Why MediCare</span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Why Patients Choose Us
          </h2>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Expert Doctors", desc: "Board-certified physicians with decades of combined experience.", icon: Award },
            { title: "Easy Booking", desc: "Book appointments online in seconds, any time of day.", icon: Calendar },
            { title: "Patient-Centered", desc: "Personalized care plans tailored to your unique needs.", icon: Heart },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-hero-gradient">
                <item.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Testimonials</span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            What Our Patients Say
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-3 flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-display font-semibold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-hero-gradient py-16 md:py-20">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl space-y-6"
        >
          <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-primary-foreground/80">
            Join thousands of patients who trust MediCare for their healthcare needs.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/doctors">
              <Button size="lg" variant="secondary" className="font-semibold">
                <Calendar className="mr-2 h-5 w-5" /> Book Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default HomePage;
