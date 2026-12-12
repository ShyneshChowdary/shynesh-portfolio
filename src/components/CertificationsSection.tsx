import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const CertificationsSection = () => (
  <section id="certifications" className="section-padding scroll-mt-20">
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <SectionHeading {...profile.sections.certifications} />
      <div className="space-y-7">
        {profile.certifications.map((item) => (
          <article key={`${item.organization}-${item.title}`}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="font-mono text-xs text-muted-foreground">{item.dates}</p>
            </div>
            <p className="mt-1 text-primary">{item.organization}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              In collaboration with {item.collaboration}
              {"details" in item && item.details ? ` · ${item.details}` : ""}
            </p>
          </article>
        ))}
      </div>
    </motion.div>
  </section>
);

export default CertificationsSection;