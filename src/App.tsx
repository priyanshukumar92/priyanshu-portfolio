// PROFESSIONAL FULL-FEATURED PORTFOLIO (ATS + Recruiter Ready)
// Features: EmailJS Contact Form, Dynamic Projects, Dark/Light Mode,
// Resume Download, Mobile-first Animations, Clean Content

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Sun, Moon, Download } from "lucide-react";
import emailjs from "@emailjs/browser";

const projects = [
  {
    title: "Age Calculator",
    description: "React-based age calculator with accurate date logic and responsive UI.",
    tech: "React, JavaScript, Tailwind",
    github: "https://github.com/Priyanshukumar92",
    live: "#",
  },
  {
    title: "Stopwatch App",
    description: "High-precision stopwatch with lap tracking and clean interface.",
    tech: "React, JS, CSS",
    github: "https://github.com/Priyanshukumar92",
    live: "#",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio showcasing projects, skills and contact form.",
    tech: "React, Tailwind",
    github: "https://github.com/Priyanshukumar92",
    live: "#",
  },
];

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

 const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();
    emailjs
      .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", form, "YOUR_PUBLIC_KEY")
      .then(() => alert("Message sent successfully"))
      .catch(() => alert("Failed to send message"));
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className={dark ? "dark" : ""}>
      <main className="min-h-screen dark:bg-black bg-white dark:text-white text-black transition-colors">

        {/* Navbar */}
        <header className="fixed w-full z-50 backdrop-blur bg-white/70 dark:bg-black/50 border-b border-black/10 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="font-bold text-xl">Priyanshu Kumar</h1>
            <div className="flex items-center gap-6">
              <button onClick={() => setDark(!dark)}>
                {dark ? <Sun /> : <Moon />}
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="min-h-screen flex items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
              Front-End React Developer
            </h2>
            <p className="max-w-2xl mx-auto text-lg opacity-80 mb-10">
              Aspiring Front-End Developer skilled in React, JavaScript and modern UI design.
              Focused on building scalable, recruiter-ready web applications.
            </p>
            <div className="flex justify-center gap-6 flex-wrap">
              <a href="#projects" className="px-8 py-4 bg-indigo-600 text-white rounded-xl">Projects</a>
              <a href="/resume.pdf" download className="px-8 py-4 border rounded-xl flex items-center gap-2">
                <Download size={18} /> Resume
              </a>
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl font-bold mb-16">Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -8 }} className="p-6 border rounded-2xl">
                  <h4 className="font-semibold text-xl mb-2">{p.title}</h4>
                  <p className="opacity-80 mb-4">{p.description}</p>
                  <p className="text-sm opacity-60 mb-6">{p.tech}</p>
                  <div className="flex gap-4">
                    <a href={p.github} target="_blank"><Github /></a>
                    <a href={p.live} target="_blank"><ExternalLink /></a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-32 max-w-3xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-10">Contact</h3>
          <form onSubmit={sendEmail} className="space-y-6">
            <input className="w-full p-4 border rounded" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input type="email" className="w-full p-4 border rounded" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <textarea className="w-full p-4 border rounded" placeholder="Message" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
            <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl">Send Message</button>
          </form>
        </section>

        {/* Footer */}
        <footer className="py-10 text-center opacity-60 border-t">
          © 2026 Priyanshu Kumar | React Developer
        </footer>
      </main>
    </div>
  );
}
