"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Sparkles,
  Zap,
  Shield,
  Database,
  Cloud,
  Users,
  Target,
  Award,
  BookOpen,
  Heart,
  ChevronDown,
} from "lucide-react"

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const skillsRef = useRef(null)
  const experienceRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true })
  const aboutInView = useInView(aboutRef, { once: true })
  const skillsInView = useInView(skillsRef, { once: true })
  const experienceInView = useInView(experienceRef, { once: true })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const skills = [
    { icon: Shield, title: "Cybersecurity", color: "from-red-500 to-pink-500" },
    { icon: Database, title: "Data Analytics", color: "from-blue-500 to-cyan-500" },
    { icon: Cloud, title: "Cloud & DevOps", color: "from-purple-500 to-indigo-500" },
    { icon: Users, title: "Agile Coaching", color: "from-green-500 to-emerald-500" },
    { icon: Target, title: "Risk Management", color: "from-orange-500 to-red-500" },
    { icon: Zap, title: "IT Leadership", color: "from-yellow-500 to-orange-500" },
  ]

  const experiences = [
    {
      company: "Export Development Canada",
      role: "Director, Delivery",
      period: "2022 – Present",
      description:
        "Strategic design and implementation of new ways of working to improve vision setting, strategic direction, and flow efficiencies.",
    },
    {
      company: "TD Bank",
      role: "Delivery Transformation Lead",
      period: "2017 – 2022",
      description:
        "Delivery Transformation Centre of Excellence leader, transforming strategic plans and delivery methods for large segments.",
    },
    {
      company: "RBC Royal Bank",
      role: "Manager, HR IT, Agile Services",
      period: "2016 – 2017",
      description: "Coaching and driving change with new agile teams on methodologies to ensure project success.",
    },
    {
      company: "Genworth Financial",
      role: "Leader, Enterprise Integration",
      period: "2006 – 2016",
      description: "Cross-functional leader for infrastructure implementation and mission-critical systems design.",
    },
  ]

  const certifications = ["PMP", "PMI-ACP", "CSM", "DAC", "CISA", "CGEIT", "ICP-ENT", "SAFe"]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
        <div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: "all 0.3s ease-out",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
      </div>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative z-10 min-h-screen flex items-center justify-center px-6"
        style={{ y, opacity }}
      >
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Technology Visionary
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent"
          >
            Linda Gallus
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
          >
            Strategic Planner • Agile Evangelist • IT Leader
            <br />
            <span className="text-lg text-purple-300">25+ Years of Excellence in Digital Transformation</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <Badge
                  variant="outline"
                  className="px-3 py-1 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border-purple-500/30 text-purple-300 hover:bg-purple-500/20 transition-all duration-300"
                >
                  {cert}
                </Badge>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1.5 }}
            className="animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-purple-400 mx-auto" />
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section ref={aboutRef} className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Transforming Organizations
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              An IT leader and certified agile coach with expertise in governance, high-performing team management, data
              integration, risk management, and software system development. Designing, enabling, and delivering value
              within your risk tolerance.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section ref={skillsRef} className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={skillsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Core Expertise
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                animate={skillsInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
              >
                <Card className="relative overflow-hidden bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm group hover:border-purple-500/50 transition-all duration-500">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  <CardContent className="p-8 relative z-10">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <skill.icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors duration-300">
                      {skill.title}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Experience Timeline */}
      <motion.section ref={experienceRef} className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={experienceInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Professional Journey
          </motion.h2>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-cyan-500" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={experienceInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative pl-20 pb-12 group"
              >
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full group-hover:scale-150 transition-transform duration-300" />

                <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm group-hover:border-purple-500/50 transition-all duration-500">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-xl font-bold text-white mb-2 md:mb-0">{exp.role}</h3>
                      <Badge variant="outline" className="w-fit bg-purple-500/10 border-purple-500/30 text-purple-300">
                        {exp.period}
                      </Badge>
                    </div>
                    <h4 className="text-lg font-semibold text-purple-300 mb-3">{exp.company}</h4>
                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Education & Growth
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500 h-full">
                <CardContent className="p-8">
                  <BookOpen className="w-12 h-12 text-purple-400 mb-6" />
                  <h3 className="text-xl font-bold text-white mb-3">Master's Degree</h3>
                  <p className="text-purple-300 mb-2">Technology Management</p>
                  <p className="text-gray-400">Memorial University</p>
                  <p className="text-sm text-gray-500 mt-2">Engineering & Applied Science Technology • 2020</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500 h-full">
                <CardContent className="p-8">
                  <Award className="w-12 h-12 text-cyan-400 mb-6" />
                  <h3 className="text-xl font-bold text-white mb-3">Bachelor's Degree</h3>
                  <p className="text-cyan-300 mb-2">Arts with Business Management</p>
                  <p className="text-gray-400">University of Waterloo</p>
                  <p className="text-sm text-gray-500 mt-2">Business Management Option • 2016</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Community Impact
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500">
              <CardContent className="p-8 text-center">
                <Heart className="w-16 h-16 text-pink-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-6">Giving Back</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <h4 className="font-semibold text-purple-300 mb-2">Girl Guides of Canada</h4>
                    <p className="text-gray-400 text-sm">Leader • 2000 – Present</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-cyan-300 mb-2">Rotary International</h4>
                    <p className="text-gray-400 text-sm">President & Member • 2010 – 2015</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-pink-300 mb-2">Habitat for Humanity</h4>
                    <p className="text-gray-400 text-sm">Build Participant • 2010 – 2015</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-gray-400 mb-4"
          >
            Designing, enabling, and delivering value within your risk tolerance
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm text-gray-500"
          >
            Digital Technology Visionary • Strategic Planner • Agile Evangelist
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
