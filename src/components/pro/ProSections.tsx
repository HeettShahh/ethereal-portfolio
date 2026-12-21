import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Mail, Github, Linkedin, ExternalLink, GraduationCap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, Reveal, Tag } from './Section';
import { profile, experience, projects, skills, education, honors, certifications, RESUME_URL } from '@/data/profile';

export function ProHero() {
  return (
    <section id="hero" className="relative z-10 flex min-h-[88vh] items-center pb-16 pt-36 lg:pt-40">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-card px-3 py-1.5 text-xs font-medium text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Open to work · Full-time roles across the USA
            </div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-muted-foreground">Software / Applied mathematics / Finance</p>
            <h1 className="mb-6 text-6xl font-semibold tracking-[-.055em] sm:text-7xl lg:text-8xl">{profile.name}<span className="text-accent">.</span></h1>
            <h2 className="mb-5 max-w-xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">Engineering systems.<br /><span className="text-muted-foreground">Turning data into insight.</span></h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground">{profile.summary}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#experience">View experience <ArrowRight className="ml-1 h-4 w-4" /></a></Button>
              <Button asChild size="lg" variant="outline"><a href={RESUME_URL} download="Heet_Shah_Resume.pdf"><Download className="mr-1 h-4 w-4" /> Download resume</a></Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
              <span>{profile.location}</span><span className="h-3 border-l border-border" /><span>UAB · Class of 2027</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Heet Shah on LinkedIn" className="transition-colors hover:text-accent"><Linkedin className="h-4 w-4" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Heet Shah on GitHub" className="transition-colors hover:text-accent"><Github className="h-4 w-4" /></a>
            </div>
          </motion.div>
          <motion.aside initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .15 }} className="editorial-card relative overflow-hidden rounded-2xl border border-border">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <span className="font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">Current research / 2026—27</span>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </div>
            <div className="px-6 pt-6 sm:px-8">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-accent">Banaszak Holl Lab · UAB</p>
              <h3 className="mb-3 text-2xl font-semibold tracking-tight">A clearer picture.<br />A more precise result.</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Python image-analysis workflows for O-PTIR microscopy. From particle classification to reproducible measurements.</p>
            </div>
            <div className="research-grid mx-6 my-6 rounded-lg border border-border px-4 py-5 sm:mx-8">
              <div className="mb-5 flex justify-between font-mono text-[10px] text-muted-foreground"><span>MEDIAN PARTICLE DIAMETER</span><span>µm</span></div>
              <div className="space-y-4">
                {[['Python · initial', '3.58', '62.8%'], ['Python · refined', '5.35', '93.9%'], ['Mountains · reference', '5.70', '100%']].map(([label, value, width], i) => (
                  <div key={label}><div className="mb-1.5 flex justify-between gap-2 text-xs"><span className="text-muted-foreground">{label}</span><span className="font-mono font-medium">{value}</span></div><div className="h-1.5 rounded-full bg-muted"><div className={`h-full rounded-full ${i === 1 ? 'bg-accent' : 'bg-foreground/25'}`} style={{ width }} /></div></div>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-muted-foreground">Python comparison across seven test fields.</p>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border px-6 py-5 sm:px-8">
              <div><span className="text-2xl font-semibold tracking-tight">24 / 24</span><p className="text-[11px] text-muted-foreground">F1 reference values reproduced</p></div>
              <a href="#experience" aria-label="Read research experience" className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent hover:text-accent"><ArrowRight className="h-4 w-4" /></a>
            </div>
          </motion.aside>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
          {[['30%', 'faster page loads'], ['50K+', 'users analyzed'], ['95%+', 'CV detection accuracy'], ['90%+', 'test coverage']].map(([value, label]) => (
            <div key={label}><div className="text-3xl font-medium tracking-tight">{value}</div><div className="mt-1 text-xs text-muted-foreground">{label}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProAbout() {
  return (
    <Section id="about" eyebrow="About" title="Engineering, mathematics, and markets">
      <Reveal className="grid md:grid-cols-3 gap-8 text-muted-foreground leading-relaxed">
        <p className="md:col-span-2">
          I study Computer Science and Applied Mathematics at the University of Alabama at Birmingham, with a minor in Finance. My work sits where these meet: scalable software, rigorous quantitative models, and data-driven decisions. I have shipped real-time systems, analytics pipelines serving users in 190+ countries, and computer-vision tooling. Currently, I develop scientific image-analysis workflows at Banaszak Holl Lab. I previously tutored advanced mathematics through December 2026. Outside of work I enjoy painting, drawing, sports, chess, and travel.
        </p>
        <div className="space-y-2 text-sm">
          <div><span className="text-foreground font-medium">Location</span><br />{profile.location}</div>
          <div><span className="text-foreground font-medium">Focus</span><br />Full-stack, scientific computing, quantitative finance</div>
        </div>
      </Reveal>
    </Section>
  );
}

export function ProExperience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional experience">
      <div className="space-y-5">
        {experience.map((e, i) => (
          <Reveal key={e.role + e.company} delay={0}>
            <article className={`editorial-card rounded-xl border p-5 sm:p-8 ${i === 0 ? 'border-accent/35' : 'border-border'}`}>
            <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground"><span>{String(i + 1).padStart(2, '0')}</span><span className="h-px w-8 bg-border" /><span>{e.period.includes('Present') ? 'Current role' : 'Previous experience'}</span></div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold">{e.role}</h3>
              <span className="text-sm text-muted-foreground">{e.period}</span>
            </div>
            <p className="text-accent mb-3">{e.company}</p>
            <ul className="space-y-1.5 text-muted-foreground list-disc pl-5 mb-3">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">{e.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            </article>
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
            <article className="project-card editorial-card h-full rounded-xl border border-border p-6 sm:p-8">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">Selected work / {String(i + 1).padStart(2, '0')}</p>
              <div className="flex items-start justify-between gap-4 mb-1">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.name} source`} className="text-muted-foreground hover:text-foreground"><ExternalLink className="h-4 w-4" /></a>}
              </div>
              <p className="text-sm text-accent mb-4">{p.subtitle}</p>
              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5 mb-4">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              {'demo' in p && p.demo && <Link to={p.demo} className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">Open live dashboard <ArrowRight className="h-3 w-3" /></Link>}
              <div className="flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            </article>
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
