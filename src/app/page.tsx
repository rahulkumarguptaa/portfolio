"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLeetcode,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import {
  ChevronDown,
  Download,
  Briefcase,
  Code2,
  Trophy,
  Terminal,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import SplashScreen from "@/components/SplashScreen";
import { resumeData } from "@/data/resume";

export default function Home() {
  const [loading, setLoading] = useState(true);

  if (loading) return <SplashScreen onComplete={() => setLoading(false)} />;

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 sm:px-8 md:px-16 lg:px-24 max-w-7xl mx-auto space-y-32">
      {/* 1. HERO SECTION */}
      <motion.section
        className="min-h-[85vh] flex flex-col justify-center relative"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <div className="space-y-6 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Available for new opportunities
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            {resumeData.basics.name}
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-indigo-400 to-purple-500 mt-2">
              {resumeData.basics.title}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl font-light text-justify">
            {resumeData.basics.summary}
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() =>
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3.5 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              View Experience <ChevronDown className="w-4 h-4" />
            </button>
            <a
              href="/Rahul_Kumar_Gupta_Resume.pdf"
              download="Rahul_Kumar_Gupta_Resume.pdf"
              className="px-8 py-3.5 rounded-lg border border-white/20 bg-white/5 backdrop-blur-md text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-wrap gap-4 pt-4 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {resumeData.basics.location}
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> {resumeData.basics.email}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> {resumeData.basics.phone}
            </span>
          </div>

          {/* PROFILES & COMPETITIVE PROGRAMMING STATS */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {resumeData.basics.profiles.map((profile) => {
              // Select Lucide icons for platforms without a brand icon.
              const Icon = ExternalLink;
              const brandIcon =
                profile.network === "LinkedIn"
                  ? faLinkedinIn
                  : profile.network === "Github"
                    ? faGithub
                    : profile.network === "LeetCode"
                      ? faLeetcode
                      : null;

              return (
                <a
                  key={profile.network}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 hover:bg-white/8 hover:border-white/20 transition-all text-sm text-gray-300 backdrop-blur-sm"
                >
                  {profile.network === "Codeforces" ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-4 h-4 group-hover:text-blue-400 transition-colors"
                      fill="currentColor"
                    >
                      <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.673 21 0 20.328 0 19.5V9c0-.828.673-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-3c-.827 0-1.5-.672-1.5-1.5v-15c0-.828.673-1.5 1.5-1.5h3zm9 7.5c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V12c0-.828.672-1.5 1.5-1.5h3z" />
                    </svg>
                  ) : brandIcon ? (
                    <FontAwesomeIcon
                      icon={brandIcon}
                      className="w-4 h-4 group-hover:text-blue-400 transition-colors"
                    />
                  ) : (
                    <Icon className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                  )}
                  <span className="font-medium">{profile.network}</span>
                  {/* If there's a score/handle attached (like 1702), display it cleanly */}
                  {profile.label !== profile.network && (
                    <span className="text-gray-500 border-l border-white/20 pl-2 ml-1 group-hover:text-gray-300 transition-colors">
                      {profile.label}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 2. EXPERIENCE SECTION */}
      <motion.section
        id="experience"
        className="scroll-mt-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <div className="flex items-center gap-4 mb-12">
          <Briefcase className="w-8 h-8 text-blue-400" />
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Experience
          </h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {resumeData.experience.map((exp, idx) => (
            <div
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-blue-400">
                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/10 bg-white/2 backdrop-blur-sm hover:bg-white/4 transition-all hover:border-white/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-blue-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-sm text-gray-500 mt-2 sm:mt-0 whitespace-nowrap">
                    {exp.startDate} — {exp.endDate}
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-gray-400 text-sm leading-relaxed flex items-start gap-2"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500/50 shrink-0" />
                      <span
                        dangerouslySetInnerHTML={{
                          __html: bullet.replace(
                            /(\b\w*\d\w*(?:%|\+)?|Azure Databricks|Azure Data Factory|Quantexa|PySpark|Azure|Python|Scala|Spark|SQL|Agile|Scrum)/g,
                            '<strong class="text-gray-200">$1</strong>',
                          ),
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 3. PROJECTS SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
      >
        <div className="flex items-center gap-4 mb-12">
          <Code2 className="w-8 h-8 text-purple-400" />
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Featured Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {resumeData.projects.map((project, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl border border-white/10 bg-linear-to-b from-white/3 to-transparent hover:border-purple-500/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{project.date}</p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-white" />
                </a>
              </div>

              <ul className="space-y-2 mb-6 grow">
                {project.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-400 flex items-start gap-2"
                  >
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-purple-500/50 shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 4. SKILLS & ACHIEVEMENTS GRID */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
        className="grid lg:grid-cols-3 gap-8"
      >
        {/* Skills */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <Terminal className="w-8 h-8 text-indigo-400" />
            <h2 className="text-3xl font-bold text-white">Technical Arsenal</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {Object.entries(resumeData.skills).map(([category, skills]) => (
              <div
                key={category}
                className="p-5 rounded-xl border border-white/10 bg-white/2"
              >
                <h4 className="text-sm font-mono text-indigo-400 mb-3">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-sm bg-white/5 border border-white/10 rounded-md text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Certs */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <Trophy className="w-8 h-8 text-amber-400" />
            <h2 className="text-3xl font-bold text-white">Milestones</h2>
          </div>

          <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full group-hover:bg-amber-500/20 transition-all" />
            <h4 className="text-amber-400 font-semibold mb-4">Achievements</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="text-2xl font-bold text-white block mb-1">
                Ranked 174
              </span>
              out of 444k+ participants in TCS CodeVita Season 11.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/2">
            <h4 className="text-white font-semibold mb-4">Certifications</h4>
            <ul className="space-y-3">
              {resumeData.certifications.map((cert, i) => (
                <li
                  key={i}
                  className="text-sm text-gray-400 flex items-center gap-2"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{" "}
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* 5. EDUCATION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
        className="pb-12"
      >
        <div className="flex items-center gap-4 mb-8">
          <GraduationCap className="w-8 h-8 text-emerald-400" />
          <h2 className="text-3xl font-bold text-white">Education</h2>
        </div>
        {resumeData.education.map((edu, idx) => (
          <div
            key={idx}
            className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border border-white/10 bg-white/2"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
              <p className="text-gray-400 mt-1">{edu.institution}</p>
            </div>
            <div className="text-right mt-4 md:mt-0">
              <div className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-sm font-medium mb-2">
                Score: {edu.score}
              </div>
              <p className="text-sm text-gray-500 block">
                {edu.startDate} — {edu.endDate}
              </p>
            </div>
          </div>
        ))}
      </motion.section>
    </div>
  );
}
