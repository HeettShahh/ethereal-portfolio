# Make the portfolio calm, polished, and professional

The goal: a recruiter opens the site and sees a serious engineer's portfolio. The 7 themes and smooth motion stay. The games move to their own page.

## 1. Main page becomes a formal portfolio
- Order: Hero, About, Experience, Projects, Skills, Education, Certificates, Contact.
- Hero: name, title (Full Stack Engineer · Data Analytics · Math/CS + Finance at UAB), a short bio, and three buttons: View Work, Download Resume, Contact.
- Copy is rewritten in a confident, professional voice. No sarcasm or jokes.
- Experience and Projects become clean case-study cards: role, dates, measurable results, tech stack.
- Skills becomes a tidy grouped list (Frontend, Backend, Data/ML, Cloud, Math) with no XP bars or game cards.
- Hobbies is shortened into one line in About.

## 2. Playgrounds move to a separate "Lab" page
- New `/lab` page holds the theme-specific demos: trading simulator, math graphs and fractals, skill tree, black hole navigator, and tech lab.
- The intro frames them as "Interactive engineering demos", like a showcase of skills.
- The navbar gets a "Lab" link. The main page has none of the game widgets.
- The terminal (Ctrl+`) still works but stays hidden. It gets a professional tone.

## 3. Keep themes and motion, but refine them
- All 7 themes and their animated backgrounds stay, toned down on the main page (lower opacity and slower movement) so text reads clearly.
- Entrance animations stay smooth and short. Remove XP pop-ups, achievement toasts, and scroll-as-game progress cues from the main page.
- Remove the eye-follow element from the navbar. The navbar becomes a clean bar with the name, section links, Lab, theme switcher, and Resume button.

## 4. Content synced from your uploads
- Read the resume, CV, and transcript. Update experience, projects, skills, education (GPA, relevant coursework), and certificates to match them exactly.
- Update the portfolio assistant and terminal answers to the same facts, in a professional tone.
- Add a "Download Resume" button (navbar, hero, contact) that serves your resume PDF. The transcript stays private unless you ask to publish it.

## Technical details
- Add a `/lab` route that lazy-loads the existing playground components with the current theme mapping.
- Gate `useScrollXP`, achievement toasts, and the eyes component off the index route.
- Add a `--bg-intensity` design token per theme to dim backgrounds on the index page.
- Host the resume PDF through lovable-assets and link it with `download`.
- Update the chatbot prompt in the `portfolio-chat` function and redeploy it.
- Update project memory: drop the rule about sarcastic dodging, and record the professional direction plus the Lab split.
