import { motion } from "framer-motion";
import { Award, Users, Clock, Heart, CheckCircle2, Target, ShieldCheck } from "lucide-react";

const team = [
  { name: "Dr. James Wilson", role: "Chief Medical Officer", specialty: "Cardiology" },
  { name: "Dr. Lisa Park", role: "Head of Surgery", specialty: "General Surgery" },
  { name: "Dr. Robert Kim", role: "Head of Pediatrics", specialty: "Pediatrics" },
  { name: "Dr. Amanda Foster", role: "Head of Neurology", specialty: "Neurology" },
];

const AboutPage = () => (
  <div className="flex flex-col">
    {/* Hero */}
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl font-bold text-primary-foreground md:text-5xl"
        >
          About MediCare
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-primary-foreground/80"
        >
          Dedicated to delivering exceptional healthcare with a patient-first approach since 2010.
        </motion.p>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-16 md:py-24">
      <div className="container grid gap-10 md:grid-cols-2">
        {[
          { icon: Target, title: "Our Mission", text: "To provide accessible, high-quality healthcare that improves the lives of individuals and communities through innovation, compassion, and excellence." },
          { icon: ShieldCheck, title: "Our Vision", text: "To be the most trusted healthcare provider, recognized for outstanding patient outcomes, advanced medical technology, and a culture of continuous improvement." },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-border bg-card p-8 shadow-card"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <item.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-3 font-display text-xl font-bold text-foreground">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="bg-card py-16 md:py-24">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-display text-3xl font-bold text-foreground md:text-4xl"
        >
          Our Core Values
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Heart, title: "Compassion", desc: "We treat every patient with empathy and kindness." },
            { icon: Award, title: "Excellence", desc: "We pursue the highest standards of medical care." },
            { icon: Users, title: "Teamwork", desc: "Collaboration across disciplines for best outcomes." },
            { icon: CheckCircle2, title: "Integrity", desc: "Transparency and ethics in everything we do." },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center shadow-card"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <v.icon className="h-7 w-7 text-primary" />
              </div>
              <h4 className="mb-1 font-display font-semibold text-foreground">{v.title}</h4>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Leadership Team */}
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-display text-3xl font-bold text-foreground md:text-4xl"
        >
          Leadership Team
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-center shadow-card"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-hero-gradient font-display text-2xl font-bold text-primary-foreground">
                {member.name.split(" ").slice(1).map(n => n[0]).join("")}
              </div>
              <h4 className="font-display font-semibold text-foreground">{member.name}</h4>
              <p className="text-sm text-primary">{member.role}</p>
              <p className="mt-1 text-xs text-muted-foreground">{member.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default AboutPage;
