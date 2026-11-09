import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Github, Linkedin, ExternalLink, GraduationCap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, Reveal, Tag } from './Section';
import { profile, experience, projects, skills, education, honors, certifications, RESUME_URL } from '@/data/profile';

export function ProHero() {
  return (
    <section id="hero" className="relative z-10 min-h-[90vh] flex items-center pt-24">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="text-sm uppercase tracking-[0.25em] text-accent mb-6">
          {profile.title}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }} className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" /> Open to work · Full-time roles across the USA
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-5xl sm:text-7xl font-semibold tracking-tight mb-6">
          {profile.name}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="max-w-2xl text-lg text-muted-foreground leading-relaxed mb-10">
          {profile.summary}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="flex flex-wrap gap-3">
          <Button asChild size="lg"><a href="#experience">View work <ArrowRight className="ml-1 h-4 w-4" /></a></Button>
          <Button asChild size="lg" variant="outline"><a href={RESUME_URL} download="Heet_Shah_Resume.pdf"><Download className="mr-1 h-4 w-4" /> Download resume</a></Button>
          <Button asChild size="lg" variant="ghost"><a href="#contact">Contact</a></Button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
          {[['30%', 'faster page loads'], ['50K+', 'users analyzed'], ['95%+', 'CV detection accuracy'], ['90%+', 'test coverage']].map(([v, l]) => (
            <div key={l} className="border-l border-border pl-4">
              <div className="text-2xl font-semibold">{v}</div>
              <div className="text-xs text-muted-foreground">{l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ProAbout() {
  return (
    <Section id="about" eyebrow="About" title="Engineering, mathematics, and markets">
      <Reveal className="grid md:grid-cols-3 gap-8 text-muted-foreground leading-relaxed">
        <p className="md:col-span-2">
          I study Computer Science and Applied Mathematics at the University of Alabama at Birmingham, with a minor in Finance. My work sits where these meet: scalable software, rigorous quantitative models, and data-driven decisions. I have shipped real-time systems, analytics pipelines serving users in 190+ countries, and computer-vision tooling. Outside of work I tutor advanced math, play sports, and follow financial markets.
        </p>
        <div className="space-y-2 text-sm">
          <div><span className="text-foreground font-medium">Location</span><br />{profile.location}</div>
          <div><span className="text-foreground font-medium">Focus</span><br />Full-stack, data, quantitative finance</div>
        </div>
      </Reveal>
    </Section>
  );
}

export function ProExperience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional experience">
      <div className="relative border-l border-border pl-8 space-y-12">
        {experience.map((e, i) => (
          <Reveal key={e.role + e.company} delay={i * 0.05}>
            <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold">{e.role}</h3>
              <span className="text-sm text-muted-foreground">{e.period}</span>
            </div>
            <p className="text-accent mb-3">{e.company}</p>
            <ul className="space-y-1.5 text-muted-foreground list-disc pl-5 mb-3">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2">{e.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ProProjects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08}>
            <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="h-full rounded-xl border border-border/60 bg-card/70 backdrop-blur p-6">
              <div className="flex items-start justify-between gap-4 mb-1">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.name} source`} className="text-muted-foreground hover:text-foreground"><ExternalLink className="h-4 w-4" /></a>}
              </div>
              <p className="text-sm text-accent mb-4">{p.subtitle}</p>
              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5 mb-4">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              {'demo' in p && p.demo && <a href={p.demo} className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">Open live dashboard <ArrowRight className="h-3 w-3" /></a>}
              <div className="flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ProSkills() {
  return (
    <Section id="skills" eyebrow="Capabilities" title="Technical skills">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05}>
            <h3 className="text-sm font-medium uppercase tracking-wider mb-3">{g.group}</h3>
            <div className="flex flex-wrap gap-2">{g.items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ProEducation() {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <div className="grid md:grid-cols-2 gap-10">
        <Reveal>
          <div className="flex items-center gap-2 mb-4"><GraduationCap className="h-5 w-5 text-accent" /><h3 className="font-semibold">University of Alabama at Birmingham</h3></div>
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.degree} className="rounded-lg border border-border/60 bg-card/70 p-4">
                <div className="flex justify-between gap-2"><span className="font-medium">{e.degree}</span><span className="text-xs text-muted-foreground">{e.period}</span></div>
                <p className="text-sm text-muted-foreground">{e.detail}</p>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">Honors: {honors.join(' · ')}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div id="certificates" className="flex items-center gap-2 mb-4 scroll-mt-24"><Award className="h-5 w-5 text-accent" /><h3 className="font-semibold">Certifications</h3></div>
          <ul className="divide-y divide-border/60">
            {certifications.map((c) => (
              <li key={c.name} className="py-3 flex justify-between gap-4 text-sm">
                <span>{c.name}</span><span className="text-muted-foreground text-right">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export function ProContactLinks() {
  return (
    <div className="flex flex-wrap gap-3 mb-10">
      <Button asChild variant="outline"><a href={`mailto:${profile.email}`}><Mail className="mr-1 h-4 w-4" />{profile.email}</a></Button>
      <Button asChild variant="outline"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin className="mr-1 h-4 w-4" />LinkedIn</a></Button>
      <Button asChild variant="outline"><a href={profile.github} target="_blank" rel="noreferrer"><Github className="mr-1 h-4 w-4" />GitHub</a></Button>
      <Button asChild><a href={RESUME_URL} download="Heet_Shah_Resume.pdf"><Download className="mr-1 h-4 w-4" />Resume</a></Button>
    </div>
  );
}
