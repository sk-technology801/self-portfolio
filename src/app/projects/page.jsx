"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

// Sample project data (replace with your actual projects)
const projects = [
  {
      title: "E-Commerce Platform",
      description: "Full-stack application with payment integration and real-time inventory",
      tech: ["Next.js", "TypeScript", "Prisma", "Stripe"],
      image: "/images/ecomerace.jpg.jpeg",
      color: "from-purple-500 to-pink-500",
      liveUrl: "https://e-com-wgmy.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/e-com",
      results: [
        "⚡ Handles 5,000+ daily transactions",
        "📈 Increased sales conversion by 35%",
        "🛒 Reduced cart abandonment by 20%",
      ],
    },
    {
      title: "Blogs",
      description: "Insights for modern businesses",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/blog site.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://blog-site-tau-khaki.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/blog-site",
      results: [
        "📝 Published 200+ blog posts",
        "👥 Attracted 10k+ monthly readers",
        "🚀 Optimized SEO for 70% organic traffic",
      ],
    },
    {
      title: "Car-hub",
      description: "Dealing of cars",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/car-hub.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://hub-orpin.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/hub",
      results: [
        "🚗 Showcased 500+ car listings",
        "📊 Improved user engagement by 40%",
        "🔍 Enhanced search functionality",
      ],
    },
    {
      title: "Bitcoin",
      description: "Trading generate extreme money",
      tech: ["React", "Python", "TensorFlow", "D3.js"],
      image: "/images/bitcoin.jpg.jpeg",
      color: "from-blue-500 to-cyan-500",
      liveUrl: "https://own-trading.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/own-trading",
      results: [
        "💸 Processed $1M+ in trades",
        "📈 Real-time market data visualization",
        "🤖 AI-driven trading insights",
      ],
    },
    {
      title: "Govt-Agency",
      description: "Platform for government use",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/govt-agency.jpg.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://car-zone-fcvj.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/state-agency",
      results: [
        "🏛️ Streamlined agency operations",
        "🔒 Secure data handling",
        "📋 Automated reporting system",
      ],
    },
    {
      title: "Business-Insight",
      description: "Fresh perspectives for growth",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/bussiness-insight.jpg.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://site-for-bussiness.vercel.app/analytics",
      codeUrl: "https://github.com/sk-technology801/site-for-bussiness",
      results: [
        "📊 Delivered actionable insights",
        "🚀 Boosted client growth by 25%",
        "📈 Real-time analytics dashboard",
      ],
    },
    {
      title: "Tourism",
      description: "Strategic Growth Tips",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/travel.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://events-lzch.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/events",
      results: [
        "🌍 Promoted 100+ destinations",
        "📸 Enhanced visual storytelling",
        "🗺️ Improved user navigation",
      ],
    },
    {
      title: "Site-code",
      description: "Strategic Growth Tips",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/office site.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://our-office-tau.vercel.app/Team",
      codeUrl: "https://github.com/sk-technology801/our-office",
      results: [
        "🏢 Streamlined team collaboration",
        "📈 Improved project tracking",
        "⚡ Fast and responsive UI",
      ],
    },
    {
      title: "Tech-Program",
      description: "Strategic Growth Tips",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/software house.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://office-wmem.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/office",
      results: [
        "💻 Managed 50+ tech projects",
        "🤝 Enhanced client communication",
        "🚀 Optimized development workflow",
      ],
    },
    {
      title: "Dashboard-Business",
      description: "Fresh perspectives for growth",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/dashbord bussiness.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://site-for-bussiness.vercel.app/analytics",
      codeUrl: "https://github.com/sk-technology801/site-for-bussiness",
      results: [
        "📊 Real-time business metrics",
        "📈 Improved decision-making",
        "🔍 Customizable dashboards",
      ],
    },
    {
      title: "Adsen",
      description: "Submit your site for approval",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/adds.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://add-sk-technology801s-projects.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/add",
      results: [
        "📢 Streamlined ad approvals",
        "🔒 Secure submission process",
        "🚀 Fast review turnaround",
      ],
    },
    {
      title: "Automotives",
      description: "Dealing of cars",
      tech: ["React Native", "Node.js", "MongoDB", "JWT"],
      image: "/images/auto-dealer.jpg.jpeg",
      color: "from-green-500 to-emerald-500",
      liveUrl: "https://car-zone-fcvj.vercel.app/",
      codeUrl: "https://github.com/sk-technology801/car-zone",
      results: [
        "🚗 Managed 1,000+ car deals",
        "📊 Enhanced sales tracking",
        "🛠️ Improved user experience",
      ],
    },
];

export default function ProjectsPage() {
  return (
    <section id="projects" className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#02010f] via-[#040d2a] to-black py-16">
      {/* Animated background grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#02010f] via-[#040d2a] to-black" />
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <motion.div
          initial={{ backgroundPositionX: 0 }}
          animate={{ backgroundPositionX: [0, 64, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            My <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base text-white/70 md:text-lg">
            A showcase of my work, blending creativity, performance, and modern web technologies to deliver impactful solutions.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 120, damping: 20 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Project Image */}
              <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Project Details */}
              <div className="mt-4">
                <h2 className="text-xl font-bold text-white">{project.title}</h2>
                <p className="mt-2 text-sm text-white/70">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="mt-4 flex items-center gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
                >
                  Live Demo <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
                >
                  GitHub <Github className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="#contact"
            scroll={true}
            className="group inline-flex items-center gap-2 rounded-2xl bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Get in Touch <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Divider */}
      <div className="mx-auto mt-16 w-full max-w-7xl px-4 md:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </section>
  );
}