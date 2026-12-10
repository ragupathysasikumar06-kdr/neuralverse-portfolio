
import { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import {
  Cpu,
  ArrowRight,
  Code2,
  Briefcase,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  MapPin,
  Download,
  User,
  CircuitBoard,
  RadioTower,
  Brain,
  BarChart3,
  Palette,
  Calendar
} from 'lucide-react'

import Projects from './components/Projects'
import { skillGroups } from './components/skillsData'
import Experience from './components/Experience'
import Contact from './components/Contact'

import './App.css'

const Processor3D = lazy(() => import('./components/Processor3D'))
const Skills3D = lazy(() => import('./components/Skills3D'))

const navigation = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Contact'
]

const domains = [
  {
    title: 'VLSI Design',
    icon: Cpu,
    description: 'RTL Design, Verilog HDL, FPGA and Digital Systems',
    color: '#00d9ff'
  },
  {
    title: 'Embedded Systems',
    icon: CircuitBoard,
    description: 'ESP32, Embedded C, IoT and Microcontrollers',
    color: '#22c55e'
  },
  {
    title: 'Antenna Engineering',
    icon: RadioTower,
    description: 'RF Design, CST Simulation and Wireless Communication',
    color: '#915eff'
  },
  {
    title: 'Artificial Intelligence',
    icon: Brain,
    description: 'Python, Machine Learning and Neural Networks',
    color: '#ec4899'
  },
  {
    title: 'Data Analytics',
    icon: BarChart3,
    description: 'Power BI, SQL, Excel and Data Visualization',
    color: '#f59e0b'
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    description: 'Figma, FlutterFlow and Application Design',
    color: '#38bdf8'
  }
]

const skillIcons = [
  Cpu,
  CircuitBoard,
  RadioTower,
  Brain,
  BarChart3,
  Palette
]

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35
  },
  visible: {
    opacity: 1,
    y: 0
  }
}

/* =====================================
   ABOUT ME SECTION
===================================== */

function About() {

  const [photoError, setPhotoError] = useState(false)

  return (

    <section id="about" className="about-section">

      <div className="section-glow" />

      <motion.div
        className="section-heading"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <p className="welcome">
          01 / DISCOVER MY JOURNEY
        </p>

        <h2>
          Beyond the <span className="gradient-text">Circuits.</span>
        </h2>

        <p>
          Engineering curiosity into intelligent solutions.
        </p>

      </motion.div>

      <div className="about-container">

        <motion.div
          className="profile-card"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="profile-frame">

            {!photoError ? (

              <img
                src="/profile.jpg"
                alt="Ragupathy S"
                className="profile-image"
                loading="lazy"
                onError={() => setPhotoError(true)}
              />

            ) : (

              <div className="profile-placeholder">
                <User size={100} strokeWidth={1} />
                <span>RAGUPATHY S</span>
              </div>

            )}

            <div className="frame-corner top-left" />
            <div className="frame-corner top-right" />
            <div className="frame-corner bottom-left" />
            <div className="frame-corner bottom-right" />

          </div>

          <div className="profile-caption">
            <span className="status-dot" />
            Future Electronics Engineer
          </div>

        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <p className="about-label">
            WHO AM I?
          </p>

          <h3>
            I'm <span className="gradient-text">Ragupathy S</span>
          </h3>

          <h4>
            Final-Year Electronics & Communication
            Engineering Student
          </h4>

          <p>
            I am a passionate engineering student from
            Dhanalakshmi Srinivasan Engineering College,
            with hands-on project experience in VLSI Design,
            Embedded Systems, Antenna Engineering,
            Artificial Intelligence and Data Analytics.
          </p>

          <p>
            I enjoy transforming theoretical engineering
            concepts into practical technological solutions.
            My interests include intelligent hardware,
            semiconductor design, IoT applications,
            wireless communication and AI-driven systems.
          </p>

          <p>
            My goal is to continuously improve my technical
            expertise and contribute to innovative engineering
            projects that solve real-world problems.
          </p>

          <div className="personal-details">

            <div className="detail-item">
              <MapPin size={20} />
              <div>
                <span>Location</span>
                <strong>Trichy, Tamil Nadu, India</strong>
              </div>
            </div>

            <div className="detail-item">
              <GraduationCap size={22} />
              <div>
                <span>Education</span>
                <strong>B.E. Electronics & Communication</strong>
              </div>
            </div>

            <div className="detail-item">
              <Calendar size={20} />
              <div>
                <span>Graduation</span>
                <strong>2027</strong>
              </div>
            </div>

            <div className="detail-item">
              <Briefcase size={20} />
              <div>
                <span>Career Interest</span>
                <strong>VLSI & Embedded Systems</strong>
              </div>
            </div>

          </div>

          <a
            href="#contact"
            className="primary-button resume-button"
          >
            <Download size={19} />
            Resume coming soon
          </a>

        </motion.div>

      </div>

      {/* Education */}

      <motion.div
        className="education-section"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        <p className="welcome">
          ACADEMIC JOURNEY
        </p>

        <h3 className="sub-heading">
          Education
        </h3>

        <div className="education-card">

          <div className="education-icon">
            <GraduationCap size={40} />
          </div>

          <div className="education-content">

            <div className="education-top">

              <span className="education-date">
                2023 - 2027
              </span>

              <span className="education-status">
                Currently Pursuing
              </span>

            </div>

            <h4>Bachelor of Engineering</h4>

            <h5>
              Electronics and Communication Engineering
            </h5>

            <p>
              Dhanalakshmi Srinivasan Engineering College
            </p>

            <p className="college-location">
              <MapPin size={15} />
              Perambalur, Tamil Nadu
            </p>

            <div className="education-tags">
              <span>Digital Electronics</span>
              <span>VLSI Design</span>
              <span>Embedded Systems</span>
              <span>Communication Systems</span>
              <span>Signal Processing</span>
            </div>

          </div>

        </div>

      </motion.div>

      {/* Engineering Domains */}

      <div className="domains-section">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="welcome">
            MULTIDISCIPLINARY ENGINEERING
          </p>

          <h3 className="sub-heading">
            My Engineering Domains
          </h3>

          <p className="domain-intro">
            Exploring technology across hardware,
            software and intelligent systems.
          </p>

        </motion.div>

        <div className="domain-grid">

          {domains.map((domain, index) => {

            const Icon = domain.icon

            return (

              <motion.article
                key={domain.title}
                className="domain-card"
                style={{
                  '--domain-color': domain.color
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08
                }}
                whileHover={{
                  y: -10,
                  rotateX: 4,
                  rotateY: -4,
                  scale: 1.02
                }}
              >

                <div className="domain-number">
                  0{index + 1}
                </div>

                <div className="domain-icon">
                  <Icon size={32} strokeWidth={1.6} />
                </div>

                <h4>{domain.title}</h4>

                <p>{domain.description}</p>

                <div className="domain-line" />

              </motion.article>

            )

          })}

        </div>

      </div>

    </section>

  )

}

/* =====================================
   PHASE 6 - SKILLS UNIVERSE
===================================== */

function Skills() {

  const [selected, setSelected] = useState(0)
  const [showGalaxy, setShowGalaxy] = useState(false)

  const currentGroup = skillGroups[selected]
  const CurrentIcon = skillIcons[selected]

  const totalSkills = skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0
  )

  return (

    <section id="skills" className="skills-section">

      <div className="skills-glow" />

      <motion.div
        className="section-heading"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        onViewportEnter={() => setShowGalaxy(true)}
      >

        <p className="welcome">
          02 / TECHNICAL EXPERTISE
        </p>

        <h2>
          My Skills <span className="gradient-text">Universe.</span>
        </h2>

        <p>
          Explore the technologies behind my engineering journey.
        </p>

      </motion.div>

      {/* Skills Statistics */}

      <div className="skills-stats">

        <div className="skill-stat">
          <strong>{skillGroups.length}</strong>
          <span>Engineering Domains</span>
        </div>

        <div className="skill-stat">
          <strong>{totalSkills}</strong>
          <span>Technical Skills & Tools</span>
        </div>

        <div className="skill-stat">
          <strong>2027</strong>
          <span>Graduation Year</span>
        </div>

      </div>

      {/* Interactive Galaxy */}

      <div className="skills-universe">

        <div className="galaxy-container">

          <div className="galaxy-header">

            <span className="status-dot" />

            INTERACTIVE TECHNOLOGY GALAXY

          </div>

          {showGalaxy ? (

            <Suspense fallback={
              <div className="galaxy-loading">
                Loading Skills Universe...
              </div>
            }>

              <Skills3D
                selected={selected}
                onSelect={setSelected}
              />

            </Suspense>

          ) : (

            <div className="galaxy-loading">
              Initializing Neuralverse...
            </div>

          )}

          <div className="galaxy-hint">
            DRAG TO ROTATE • CLICK A PLANET TO EXPLORE
          </div>

        </div>

        {/* Selected Skill Details */}

        <div className="skill-detail-wrapper">

          <AnimatePresence mode="wait">

            <motion.div
              key={selected}
              className="skill-detail"
              style={{
                '--skill-color': currentGroup.color
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >

              <p className="skill-detail-label">
                SELECTED TECHNOLOGY DOMAIN
              </p>

              <div className="selected-skill-icon">
                <CurrentIcon size={38} />
              </div>

              <h3>{currentGroup.name}</h3>

              <p className="skill-description">
                {currentGroup.description}
              </p>

              <div className="selected-skill-tags">

                {currentGroup.skills.map((skill, index) => (

                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    {skill}
                  </motion.span>

                ))}

              </div>

              <div className="skill-detail-footer">
                {currentGroup.skills.length} Skills & Technologies
              </div>

            </motion.div>

          </AnimatePresence>

        </div>

      </div>

      {/* Accessible Skill Category Buttons */}

      <div className="skill-selector">

        {skillGroups.map((group, index) => {

          const Icon = skillIcons[index]

          return (

            <button
              key={group.name}
              type="button"
              className={`skill-select-button ${
                selected === index ? 'selected' : ''
              }`}
              style={{
                '--skill-color': group.color
              }}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >

              <Icon size={19} />

              {group.short}

            </button>

          )

        })}

      </div>

      {/* Complete Technical Skills Grid */}

      <div className="technology-section">

        <p className="welcome">
          ENGINEERING TOOLKIT
        </p>

        <h3 className="sub-heading">
          Technologies I Work With
        </h3>

        <div className="technology-grid">

          {skillGroups.map((group, index) => {

            const Icon = skillIcons[index]

            return (

              <motion.article
                key={group.name}
                className="technology-card"
                style={{
                  '--skill-color': group.color
                }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06
                }}
                whileHover={{ y: -6 }}
              >

                <div className="technology-card-header">

                  <div className="technology-icon">
                    <Icon size={26} />
                  </div>

                  <h4>{group.name}</h4>

                </div>

                <div className="technology-tags">

                  {group.skills.map((skill) => (

                    <span key={skill}>
                      {skill}
                    </span>

                  ))}

                </div>

              </motion.article>

            )

          })}

        </div>

      </div>

    </section>

  )

}

/* =====================================
   MAIN APPLICATION
===================================== */

function ProcessorPreview({ onActivate, loading = false }) {
  return (
    <div className="processor-preview">
      <div className="processor-preview-ring" aria-hidden="true" />
      <div className="processor-preview-chip" aria-hidden="true"><Cpu size={100} strokeWidth={1.2} /></div>
      {loading ? <span role="status">Loading neural core...</span> : (
        <button type="button" className="secondary-button" onClick={onActivate}>Explore interactive 3D</button>
      )}
    </div>
  )
}

function DeferredProcessor() {
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const timer = window.setTimeout(() => setActive(true), 1800)
    return () => window.clearTimeout(timer)
  }, [])
  return active ? (
    <Suspense fallback={<ProcessorPreview loading />}>
      <Processor3D />
      <div className="interaction-hint">DRAG TO EXPLORE THE NEURAL CORE</div>
    </Suspense>
  ) : <ProcessorPreview onActivate={() => setActive(true)} />
}

function App() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (

    <div className="portfolio">

      {/* Navigation */}

      <nav className="navbar">

        <a href="#home" className="logo">

          <Cpu size={30} />

          <span>
            NEURAL<span className="accent">VERSE</span>
          </span>

        </a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

          {navigation.map((item) => (

            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>

          ))}

        </div>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>

      {/* Hero Section */}

      <section id="home" className="hero">

        <div className="background-grid" />
        <div className="glow glow-one" />
        <div className="glow glow-two" />

        <div className="hero-content">

          <div className="status">

            <span className="status-dot" />

            Open to Engineering Opportunities

          </div>

          <p className="welcome">
            WELCOME TO MY ENGINEERING UNIVERSE
          </p>

          <h1>

            Hi, I'm <br />

            <span className="gradient-text">
              Ragupathy S
            </span>

          </h1>

          <h2>
            Electronics & Communication Engineer
          </h2>

          <p className="description">

            Exploring the future of engineering through
            VLSI Design, Embedded Systems, Artificial
            Intelligence, Wireless Communication and
            Data Analytics.

          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore Projects
              <ArrowRight size={19} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>

          </div>

          <div className="social-links">

            <a
              href="#contact"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile coming soon"
            >
              <Code2 />
            </a>

            <a
              href="https://www.linkedin.com/in/ragupathy-s-39b7b5341"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Briefcase />
            </a>

          </div>

        </div>

        <div className="hero-visual">
          <DeferredProcessor />
        </div>

        <a
          href="#about"
          className="scroll-indicator"
          aria-label="Scroll to about"
        >
          <ChevronDown />
        </a>

      </section>

   
      {/* Completed Sections */}

      <About />
      <Skills />
      <Projects />
      <Experience />

      <Contact />

    </div>

  )

}

export default App
