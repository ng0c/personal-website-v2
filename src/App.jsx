import { motion } from "framer-motion";
import { Download, GraduationCap, TrendingUp, BookOpen, Code2, MapPin, Compass, Code, Database, Palette, GitBranch, Server, Cloud, MessageCircle, Box, Network } from "lucide-react";

const skills = [
  {
    category: "Languages",
    items: [
      { name: "Java", icon: Code, color: "#F89820" },
      { name: "SQL", icon: Database, color: "#336791" },
    ]
  },
  {
    category: "Frameworks",
    items: [
      { name: "Spring Boot", icon: Server, color: "#6CB33F" },
    ]
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: Cloud, color: "#FF9900" },
      { name: "Docker", icon: Box, color: "#2496ED" },
      { name: "Kubernetes", icon: Network, color: "#326CE5" },
    ]
  },
  {
    category: "Messaging",
    items: [
      { name: "Kafka", icon: MessageCircle, color: "#000000" },
      { name: "IBM MQ", icon: MessageCircle, color: "#0F6FD6" },
    ]
  },
  {
    category: "Other",
    items: [
      { name: "Git", icon: GitBranch, color: "#F1502F" },
    ]
  }
];

const timeline = [
  { year: "2016", text: "Left Norway to study psychology in London", icon: MapPin },
  { year: "2019", text: "Graduated with a BSc in Psychology", icon: GraduationCap },
  { year: "Jan 2020", text: "Started my career as a Data Analyst", icon: TrendingUp },
  { year: "Oct 2020", text: "Pursued an MSc in Computer Science", icon: BookOpen },
  { year: "2021", text: "Graduated with an MSc in Computer Science and started my career with Capco", icon: Code2 },
  { year: "Now", text: "Working as a backend software engineer in London", icon: MapPin },
];

export default function App() {
  return (
    <main className="bg-[#faf8f4] text-[#2a2520] font-sans scroll-smooth">
      <Nav />
      <Hero />
      <Skills />
      <Timeline />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 z-50 bg-transparent">
      <p className="font-serif text-lg cursor-pointer hover:text-[#c85a38] transition">
        <a href="#top">Anita Nguyen</a>
      </p>

      <div className="flex items-center gap-4">
        <a
          href="#contact"
          className="px-4 py-2 rounded-full border border-[#c85a38] text-sm hover:bg-[#c85a38] hover:text-white transition"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="top" className="h-screen flex items-center justify-center px-6 relative pt-16">
      {/* shape wrapper with overflow-hidden */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] bg-[#e8d5c4] rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[420px] h-[420px] bg-[#f0e5d8] rounded-full blur-3xl opacity-40" />
        <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-[#d4a574] rounded-full blur-3xl opacity-20" />
      </div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-3xl relative z-10"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block mb-4 p-3 rounded-full bg-[#c85a38]/10 border border-[#c85a38]/30"
        >
          <Compass size={24} className="text-[#c85a38]" />
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl tracking-tight leading-tight font-serif">
          Hi, I'm Anita
        </h1>

        <p className="mt-6 text-lg text-[#8b6f47]">
            A backend software engineer
        </p>
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto relative">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#e8d5c4] rounded-full blur-3xl opacity-15" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#d4a574] rounded-full blur-3xl opacity-15" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-serif mb-4">Skills & Technologies</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#c85a38] to-[#d4a574]" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((skillGroup, groupIndex) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={groupIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
            className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-[#e8d5c4] hover:border-[#c85a38] transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-[#a0522d] mb-6">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-4">
              {skillGroup.items.map((skill, itemIndex) => {
                const IconComponent = skill.icon;
                return (
                  <motion.div
                    key={itemIndex}
                    whileHover={{ y: -8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="p-3 rounded-xl bg-gradient-to-br from-white to-[#f5f3f0] border border-[#e8d5c4] hover:shadow-lg transition-all duration-300">
                      <IconComponent size={28} style={{ color: skill.color }} />
                    </div>
                    <span className="text-xs font-medium text-[#8b6f47] text-center">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="px-6 py-24 max-w-4xl mx-auto relative">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#e8d5c4] rounded-full blur-3xl opacity-15" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4a574] rounded-full blur-3xl opacity-15" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-serif mb-4">My Journey</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#c85a38] to-[#d4a574]" />
      </motion.div>

      <div className="relative pl-8 pr-8">
        {/* Vertical line - positioned absolutely */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#d4a574] via-[#c85a38] to-[#d4a574] -translate-x-1/2 hidden sm:block" />

        {timeline.map((item, index) => {
          const IconComponent = item.icon;
          const isLeft = index % 2 === 0;
          
          return (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-10 flex items-center relative"
            >
              {/* Left card */}
              {isLeft && (
                <>
                  <div className="w-1/2 pr-12">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="p-5 rounded-xl bg-white border border-[#e8d5c4] shadow-md hover:shadow-lg transition-shadow"
                    >
                      <p className="text-base font-semibold text-[#a0522d] mb-3">{item.year}</p>
                      <div className="flex items-start gap-3">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#c85a38]/10 border border-[#c85a38]/30 flex items-center justify-center text-[#c85a38]"
                        >
                          <IconComponent size={20} />
                        </motion.div>
                        <div className="flex-1">
                          <p className="text-base leading-relaxed text-gray-700">{item.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Center dot only */}
                  <div className="absolute left-1/2 -translate-x-1/2">
                    <div className="w-4 h-4 rounded-full bg-[#c85a38] border-2 border-white shadow-md z-10" />
                  </div>
                </>
              )}

              {/* Right card */}
              {!isLeft && (
                <>
                  {/* Center dot only */}
                  <div className="absolute left-1/2 -translate-x-1/2">
                    <div className="w-4 h-4 rounded-full bg-[#c85a38] border-2 border-white shadow-md z-10" />
                  </div>

                  <div className="w-1/2 ml-auto pl-12">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="p-5 rounded-xl bg-white border border-[#e8d5c4] shadow-md hover:shadow-lg transition-shadow"
                    >
                      <p className="text-base font-semibold text-[#a0522d] mb-3">{item.year}</p>
                      <div className="flex items-start gap-3">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#c85a38]/10 border border-[#c85a38]/30 flex items-center justify-center text-[#c85a38]"
                        >
                          <IconComponent size={20} />
                        </motion.div>
                        <div className="flex-1">
                          <p className="text-base leading-relaxed text-gray-700">{item.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section className="px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl mb-6 font-serif">Resume</h2>

        <p className="text-[#8b6f47] mb-8 max-w-md mx-auto">
          A one-page overview of my work, experience, and technical skills.
        </p>

        <a
          href="/resume-anita-nguyen.pdf"
          download
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#c85a38] text-white hover:bg-[#a04528] transition shadow-md"
        >
          <Download size={18} />
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 py-28 text-center relative">
      {/* background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d4a574] rounded-full blur-3xl opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-serif mb-4">Let’s connect</h2>

        <p className="text-[#8b6f47] mb-8 max-w-md mx-auto">
          If you’re building something interesting or just want to chat - feel free to reach out.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* Email */}
          <a
            href="mailto:anitatnguyen@outlook.com"
            className="px-6 py-3 rounded-full border border-[#c85a38] hover:bg-[#c85a38] hover:text-white transition"
          >
            Email me
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/anita-nguyen"
            target="_blank"
            className="px-6 py-3 rounded-full border border-[#c85a38] hover:bg-[#c85a38] hover:text-white transition"
          >
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/ng0c"
            target="_blank"
            className="px-6 py-3 rounded-full border border-[#c85a38] hover:bg-[#c85a38] hover:text-white transition"
          >
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 py-16 text-center text-[#8b6f47] text-sm">
      <p className="mb-2">Anita Nguyen © {new Date().getFullYear()}</p>
    </footer>
  );
}