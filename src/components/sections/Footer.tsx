import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 py-8">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-6">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">Email</a>
        </div>
      </div>
    </footer>
  );
}
