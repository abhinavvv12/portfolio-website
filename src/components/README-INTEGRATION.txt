PORTFOLIO COMPONENT UPDATE

1. Replace your existing component files with the matching JSX files in this folder.
2. Rename the old Acheivements.jsx file to Achievements.jsx (correct spelling).
3. Update the import in App.jsx to:
   import Achievements from "./components/Achievements";
   (Adjust the path to match your folder structure.)
4. Render <Achievements /> once. Remove <Stats /> from App.jsx because its metrics are now consolidated into Achievements.
5. Keep your existing component order, for example:
   <Navbar />
   <Hero />
   <About />
   <Achievements />
   <Skills />
   <Projects />
   <Education />
   <Contact />
   <Footer />
6. Contact.jsx has two values you MUST replace:
   - LINKEDIN_URL: replace YOUR-LINKEDIN-SLUG with your actual LinkedIn profile slug.
   - RESUME_URL: add your resume PDF to public/ named Abhinav_Raparthi_Resume.pdf, or change the path.
7. The project metrics in Nirmaan are taken from the details you supplied in your message. Verify each number before publishing.
8. This update intentionally does not invent screenshots, architecture diagrams, or a working contact form endpoint. Add real project screenshots/GIFs when you have them.
9. In public/index.html (Create React App) or index.html at the project root (Vite), update the title and description:
   <title>Abhinav Raparthi | Full-Stack Developer</title>
   <meta name="description" content="Abhinav Raparthi — Computer Science (AI & ML) student building full-stack applications with React, Node.js, Express and MongoDB." />
   <meta property="og:title" content="Abhinav Raparthi | Full-Stack Developer" />
   <meta property="og:description" content="Explore Abhinav's full-stack projects, skills and experience." />
   <meta property="og:type" content="website" />
   <meta property="og:url" content="https://abhinavvv12.github.io/Portfolio/" />
   <meta property="og:image" content="https://YOUR-DOMAIN/og-image.png" />
   Add a favicon with a real image file and:
   <link rel="icon" type="image/png" href="/favicon.png" />
10. The navbar uses IntersectionObserver and the hero uses Tailwind arbitrary background utilities. No new npm package is required.
11. Confirm that your Tailwind version supports arbitrary values such as bg-[linear-gradient(...)]. If the grid background doesn't render, remove that decorative div; the rest of the hero still works.
12. The portfolio URL above is the one previously shared. If you now deploy elsewhere, update og:url.
