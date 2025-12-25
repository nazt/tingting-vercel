import { Github, Linkedin, Mail, MapPin, ExternalLink, Award, BookOpen, Cpu, Cloud, Radio, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold gradient-text">NW</span>
          <div className="flex gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#publications" className="hover:text-white transition">Research</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <span className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm border border-blue-500/20">
              PhD Candidate @ Chiang Mai University
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Nat Weerawan</span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 mb-4">
            The Architect of Connected Lanna
          </p>

          <p className="text-lg text-zinc-500 max-w-2xl mx-auto mb-8">
            Civic Technologist | IoT Engineer | Environmental Researcher
          </p>

          <p className="text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Pioneering a &ldquo;Local-First&rdquo; model of innovation that leverages global open-source
            technologies to solve regional challenges in air quality, flood management,
            and sustainable energy systems across Southeast Asia.
          </p>

          <div className="flex justify-center gap-4 mb-16">
            <a
              href="https://github.com/nazt"
              target="_blank"
              className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/nazt"
              target="_blank"
              className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:nat@cmmc.io"
              className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="text-3xl font-bold text-blue-400">700+</div>
              <div className="text-sm text-zinc-500">DustBoy Nodes</div>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="text-3xl font-bold text-emerald-400">1000+</div>
              <div className="text-sm text-zinc-500">GitHub Repos</div>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="text-3xl font-bold text-amber-400">65%</div>
              <div className="text-sm text-zinc-500">CO2 Reduction</div>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="text-3xl font-bold text-purple-400">10+</div>
              <div className="text-sm text-zinc-500">Publications</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="gradient-text">About</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Background
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Based in Chiang Mai, Thailand, I represent the evolution of the Thai technologist
                from a consumer of imported electronics to a creator of indigenous, industrial-grade
                solutions. As President of the Chiang Mai Maker Club (CMMC), I&apos;ve helped build a
                culture of open innovation in Southeast Asia.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                Currently pursuing a PhD at Chiang Mai University&apos;s Multi-Interdisciplinary School (MIdS),
                my research focuses on IoT systems for environmental monitoring and sustainable energy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Philosophy
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                  <div className="font-medium text-blue-400 mb-1">Local-First Innovation</div>
                  <div className="text-sm text-zinc-500">Adapting global open-source tech to solve regional challenges</div>
                </div>
                <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                  <div className="font-medium text-emerald-400 mb-1">Radical Openness</div>
                  <div className="text-sm text-zinc-500">Distributing the capacity to innovate through open source</div>
                </div>
                <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                  <div className="font-medium text-amber-400 mb-1">Civic Technology</div>
                  <div className="text-sm text-zinc-500">Engineering excellence linked to social responsibility</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">
            <span className="gradient-text">Flagship Projects</span>
          </h2>
          <p className="text-zinc-500 text-center mb-12 max-w-2xl mx-auto">
            Building survival tools for a changing climate
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* DustBoy */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 card-hover">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                <Cloud className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">DustBoy</h3>
              <p className="text-zinc-500 text-sm mb-4">
                Nationwide low-cost air quality monitoring network with 700+ nodes,
                democratizing access to pollution data during Northern Thailand&apos;s
                critical haze seasons.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">PM2.5</span>
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">ESP8266</span>
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">NB-IoT</span>
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded">ML Calibration</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 text-sm">
                <Award className="w-4 h-4" />
                NIA Innovation Award 2024
              </div>
            </div>

            {/* FloodBoy */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 card-hover">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4">
                <Radio className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">FloodBoy</h3>
              <p className="text-zinc-500 text-sm mb-4">
                AI-accelerated, radar-based hydrological monitoring system for
                climate adaptation. Features mm-level accuracy and 30-day
                solar-powered autonomy.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded">Microwave Radar</span>
                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded">AI/ML</span>
                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded">Solar Power</span>
                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded">Claude AI</span>
              </div>
              <a href="https://www.youtube.com/watch?v=z8mzOcuSmQQ" target="_blank" className="flex items-center gap-2 text-emerald-400 text-sm hover:underline">
                <ExternalLink className="w-4 h-4" />
                Watch Demo
              </a>
            </div>

            {/* Smart Energy */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 card-hover">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Energy Systems</h3>
              <p className="text-zinc-500 text-sm mb-4">
                IoT-based HVAC optimization using fuzzy logic control, achieving
                65% reduction in annual carbon emissions compared to
                continuous operation.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs rounded">IoT</span>
                <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs rounded">Fuzzy Logic</span>
                <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs rounded">HVAC</span>
                <span className="px-2 py-1 bg-amber-500/10 text-amber-400 text-xs rounded">Sustainability</span>
              </div>
              <a href="https://www.mdpi.com/2071-1050/17/14/6359" target="_blank" className="flex items-center gap-2 text-amber-400 text-sm hover:underline">
                <BookOpen className="w-4 h-4" />
                Read Paper
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="gradient-text">Technical Stack</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-5 h-5 text-blue-400" />
                <h3 className="font-semibold">Hardware</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["ESP8266", "ESP32", "Arduino", "Raspberry Pi", "PMS5003", "Radar Sensors"].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full">{tech}</span>
                ))}
              </div>
            </div>

            <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <Radio className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold">Connectivity</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Wi-Fi", "NB-IoT", "LoRa", "ESP-NOW", "MQTT", "HTTP/REST"].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full">{tech}</span>
                ))}
              </div>
            </div>

            <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold">Backend & AI</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Python", "Node.js", "Flask", "MongoDB", "Claude AI", "GitHub Copilot"].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="gradient-text">Research & Publications</span>
          </h2>

          <div className="space-y-4">
            {[
              {
                year: "2025",
                title: "Optimizing Residential Energy Usage with Smart Devices",
                venue: "Sustainability (MDPI)",
                type: "Journal Article",
                link: "https://www.mdpi.com/2071-1050/17/14/6359"
              },
              {
                year: "2025",
                title: "Precision and Accuracy Analysis of PM2.5 Light-Scattering Sensor",
                venue: "Atmosphere (MDPI)",
                type: "Journal Article",
                link: "#"
              },
              {
                year: "2024",
                title: "FloodBoy: AI-Powered Flood Management System",
                venue: "CMU Research Project",
                type: "Research Project",
                link: "https://www.cmu.ac.th/en/article/10b68f4a-1f9a-4e0e-a4a2-cabc8f5cee5b"
              },
              {
                year: "2021",
                title: "How I Build an End-to-End IoT System with Python",
                venue: "PyCon Thailand",
                type: "Conference Talk",
                link: "https://2021.th.pycon.org/pages/speakers"
              },
              {
                year: "2016",
                title: "CMMC_NB-IoT Library",
                venue: "Open Source",
                type: "Software Library",
                link: "https://github.com/cmmakerclub/CMMC_NB-IoT"
              }
            ].map((pub, i) => (
              <a
                key={i}
                href={pub.link}
                target="_blank"
                className="block p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-zinc-700 transition group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm text-zinc-500">{pub.year}</span>
                      <span className="px-2 py-0.5 bg-zinc-800 text-zinc-400 text-xs rounded">{pub.type}</span>
                    </div>
                    <h3 className="font-medium group-hover:text-blue-400 transition">{pub.title}</h3>
                    <p className="text-sm text-zinc-500">{pub.venue}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-blue-400 transition flex-shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Roles */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="gradient-text">Institutional Roles</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                org: "Chiang Mai Maker Club",
                role: "President / Co-founder",
                desc: "Knowledge transfer, talent incubation"
              },
              {
                org: "Maker Asia Co., Ltd.",
                role: "Software Developer",
                desc: "Commercialization, formal deployment"
              },
              {
                org: "Chiang Mai University",
                role: "PhD Researcher",
                desc: "Scientific validation, research"
              },
              {
                org: "Hackster.io",
                role: "Top Contributor",
                desc: "Global visibility, code sharing"
              }
            ].map((item, i) => (
              <div key={i} className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
                <div className="text-sm text-zinc-500 mb-1">{item.org}</div>
                <div className="font-medium mb-2">{item.role}</div>
                <div className="text-xs text-zinc-600">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            <span className="gradient-text">Let&apos;s Connect</span>
          </h2>
          <p className="text-zinc-500 mb-8">
            Interested in collaboration on civic technology, environmental monitoring,
            or IoT research? Reach out.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="https://github.com/nazt"
              target="_blank"
              className="flex items-center gap-2 px-6 py-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a
              href="mailto:nat@cmmc.io"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 rounded-full hover:bg-blue-500 transition"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-zinc-500 text-sm">
            &copy; 2025 Nat Weerawan. Built with Next.js & Tailwind CSS.
          </div>
          <div className="flex items-center gap-2 text-zinc-600 text-sm">
            <MapPin className="w-4 h-4" />
            Chiang Mai, Thailand
          </div>
        </div>
      </footer>
    </div>
  );
}
