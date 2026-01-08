import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Backend connect next step
    console.log('Form submitted:', formData)
    alert('Message sent to priyanshukumar20122005@gmail.com!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/25 to-slate-900 text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Priyanshu Kumar
          </h1>
          <ul className="hidden md:flex space-x-8">
            <li><a href="#home" className="hover:text-purple-400 font-semibold transition-all">Home</a></li>
            <li><a href="#about" className="hover:text-purple-400 font-semibold transition-all">About</a></li>
            <li><a href="#projects" className="hover:text-purple-400 font-semibold transition-all">Projects</a></li>
            <li><a href="#contact" className="hover:text-purple-400 font-semibold transition-all">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen pt-24 flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block p-4 bg-white/10 backdrop-blur-xl rounded-3xl mb-8 border border-white/20 shadow-2xl">
            <div className="text-6xl animate-bounce">🚀</div>
          </div>
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent mb-6 leading-tight">
            Aspiring Front-End<br/>Web Developer
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed opacity-90">
            Building responsive web applications using HTML5, CSS3, JavaScript & React.js. B.E. CSE (CGPA 8.0) from Dhanalakshmi Srinivasan Engineering College.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#projects" className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1">
              Explore Projects
            </a>
            <a href="#contact" className="border-2 border-white/40 hover:border-white/80 hover:bg-white/10 px-10 py-5 rounded-2xl text-xl font-bold backdrop-blur-sm transition-all duration-300 hover:scale-105">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          About Priyanshu
        </h2>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-white">Education</h3>
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                  <h4 className="font-bold text-xl mb-2">B.E. Computer Science & Engineering</h4>
                  <p className="opacity-90">Dhanalakshmi Srinivasan Engineering College (Autonomous) | 2022-2026</p>
                  <p className="text-purple-400 font-semibold mt-2">Current CGPA: 8.0</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                  <h4 className="font-bold text-xl mb-2">Intermediate (12th)</h4>
                  <p className="opacity-90">M.P.S. Science College, Muzaffarpur | 2020-2022 | 71.4%</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                  <h4 className="font-bold text-xl mb-2">Matriculation (10th)</h4>
                  <p className="opacity-90">High School Motipur | Secured 68%</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 text-white">Internships</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <h4 className="font-bold mb-2">Internshala (Remote)</h4>
                  <p className="opacity-90 text-sm">Web Development with AI + Job Prep</p>
                </div>
                <div className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <h4 className="font-bold mb-2">Main Flow Services (Remote)</h4>
                  <p className="opacity-90 text-sm">June 2025 - July 2025 | Web Development</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-white">Technical Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <span className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 p-4 rounded-xl text-center font-semibold hover:bg-purple-500/30 transition-all">HTML5</span>
                <span className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 p-4 rounded-xl text-center font-semibold hover:bg-purple-500/30 transition-all">CSS3</span>
                <span className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 p-4 rounded-xl text-center font-semibold hover:bg-purple-500/30 transition-all">Bootstrap</span>
                <span className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 p-4 rounded-xl text-center font-semibold hover:bg-purple-500/30 transition-all">JavaScript</span>
                <span className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 p-4 rounded-xl text-center font-semibold hover:bg-emerald-500/30 transition-all">React.js</span>
                <span className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 border border-orange-500/40 p-4 rounded-xl text-center font-semibold hover:bg-orange-500/30 transition-all">VS Code</span>
                <span className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/40 p-4 rounded-xl text-center font-semibold hover:bg-green-500/30 transition-all">Git/GitHub</span>
              </div>
            </div>
            <div className="text-center p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Soft Skills</h3>
              <p className="opacity-90">Effective Communication | Leadership | Time Management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-white/3 backdrop-blur-sm">
        <h2 className="text-5xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="text-6xl mb-6 group-hover:rotate-12 transition-transform duration-500">📱</div>
            <h3 className="text-2xl font-bold mb-4 text-white">Age Calculator</h3>
            <p className="mb-6 opacity-90 leading-relaxed">Interactive age calculator app with precise date calculations and responsive design.</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-4 py-2 bg-purple-500/30 border border-purple-500/50 text-purple-200 rounded-full text-sm font-semibold">React.js</span>
              <span className="px-4 py-2 bg-orange-500/30 border border-orange-500/50 text-orange-200 rounded-full text-sm font-semibold">JavaScript</span>
              <span className="px-4 py-2 bg-indigo-500/30 border border-indigo-500/50 text-indigo-200 rounded-full text-sm font-semibold">Bootstrap</span>
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/Priyanshukumar92" target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-4 rounded-xl text-center font-bold shadow-lg hover:shadow-purple-500/25 transition-all">View on GitHub</a>
              <button className="flex-1 border-2 border-white/50 hover:border-white/80 hover:bg-white/10 px-6 py-4 rounded-xl font-bold backdrop-blur-sm transition-all">Live Demo</button>
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="text-6xl mb-6 group-hover:rotate-12 transition-transform duration-500">⏱️</div>
            <h3 className="text-2xl font-bold mb-4 text-white">Stopwatch</h3>
            <p className="mb-6 opacity-90 leading-relaxed">Precision stopwatch with lap timing, start/pause/reset functionality and modern UI.</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-4 py-2 bg-purple-500/30 border border-purple-500/50 text-purple-200 rounded-full text-sm font-semibold">React.js</span>
              <span className="px-4 py-2 bg-orange-500/30 border border-orange-500/50 text-orange-200 rounded-full text-sm font-semibold">JavaScript</span>
              <span className="px-4 py-2 bg-indigo-500/30 border border-indigo-500/50 text-indigo-200 rounded-full text-sm font-semibold">Bootstrap</span>
              <span className="px-4 py-2 bg-emerald-500/30 border border-emerald-500/50 text-emerald-200 rounded-full text-sm font-semibold">HTML5/CSS3</span>
            </div>
            <div className="flex gap-4">
              <a href="https://github.com/Priyanshukumar92" target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-4 rounded-xl text-center font-bold shadow-lg hover:shadow-purple-500/25 transition-all">View on GitHub</a>
              <button className="flex-1 border-2 border-white/50 hover:border-white/80 hover:bg-white/10 px-6 py-4 rounded-xl font-bold backdrop-blur-sm transition-all">Live Demo</button>
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 overflow-hidden lg:col-span-2">
            <div className="text-6xl mb-6 group-hover:rotate-12 transition-transform duration-500">🏠</div>
            <h3 className="text-2xl font-bold mb-4 text-white">Landing Page & College Portfolio</h3>
            <p className="mb-6 opacity-90 leading-relaxed">Professional landing pages and college portfolio showcasing responsive design skills with pixel-perfect layouts.</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-4 py-2 bg-indigo-500/30 border border-indigo-500/50 text-indigo-200 rounded-full text-sm font-semibold">HTML5</span>
              <span className="px-4 py-2 bg-cyan-500/30 border border-cyan-500/50 text-cyan-200 rounded-full text-sm font-semibold">CSS3</span>
              <span className="px-4 py-2 bg-pink-500/30 border border-pink-500/50 text-pink-200 rounded-full text-sm font-semibold">Bootstrap</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://github.com/Priyanshukumar92" target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-4 rounded-xl text-center font-bold shadow-lg hover:shadow-purple-500/25 transition-all">View on GitHub</a>
              <button className="flex-1 border-2 border-white/50 hover:border-white/80 hover:bg-white/10 px-6 py-4 rounded-xl font-bold backdrop-blur-sm transition-all">Live Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-black text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Certifications
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/40 p-8 rounded-3xl backdrop-blur-xl hover:scale-105 transition-all group">
            <div className="text-4xl mb-4 group-hover:rotate-6 transition">🏆</div>
            <h3 className="font-bold text-xl mb-2 text-emerald-100">Responsive Web Design</h3>
            <p className="opacity-90 text-sm">freeCodeCamp | 2024</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border-2 border-blue-500/40 p-8 rounded-3xl backdrop-blur-xl hover:scale-105 transition-all group">
            <div className="text-4xl mb-4 group-hover:rotate-6 transition">📚</div>
            <h3 className="font-bold text-xl mb-2 text-blue-100">Front-End Development</h3>
            <p className="opacity-90 text-sm">Great Learning | 2024</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/40 p-8 rounded-3xl backdrop-blur-xl hover:scale-105 transition-all group">
            <div className="text-4xl mb-4 group-hover:rotate-6 transition">💻</div>
            <h3 className="font-bold text-xl mb-2 text-purple-100">HTML5 CSS3 Responsive</h3>
            <p className="opacity-90 text-sm">Mind Lusters | 2024</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 max-w-4xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold mb-6">Let's work together!</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                <div className="text-2xl">📱</div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="opacity-90">+91 9262954665</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                <div className="text-2xl">✉️</div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="opacity-90 break-words">priyanshukumar20122005@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                <div className="text-2xl">📍</div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="opacity-90">Motipur, Muzaffarpur, Bihar 843111</p>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-semibold mb-3">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-white/60 text-lg focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <label className="block text-lg font-semibold mb-3">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-white/60 text-lg focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-lg font-semibold mb-3">Message</label>
              <textarea
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-white/60 text-lg resize-vertical focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all"
                placeholder="Tell me about your project requirements..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:via-indigo-700 hover:to-purple-800 px-12 py-6 rounded-3xl text-xl font-black shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              Send Message 🚀
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-white/70">
        <div className="max-w-4xl mx-auto px-6">
          <p className="mb-4">&copy; 2026 Priyanshu Kumar. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mb-6 opacity-80">
            <a href="https://linkedin.com/in/priyanshu-kumar9262" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="https://github.com/Priyanshukumar92" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">GitHub</a>
            <a href="mailto:priyanshukumar20122005@gmail.com" className="hover:text-emerald-400 transition-colors">Email</a>
          </div>
          <p className="text-sm opacity-60">Made with React + Vite + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}

export default App
