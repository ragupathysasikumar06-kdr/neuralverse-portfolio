
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import {
  Cpu,
  CircuitBoard,
  RadioTower,
  Brain,
  BarChart3,
  Palette,
  ArrowUpRight,
  Code2,
  X,
  Layers,
  CheckCircle,
  Target,
  Zap
} from 'lucide-react'

import './Projects.css'

const categories = [
  'All Projects',
  'VLSI',
  'Embedded',
  'Antenna',
  'AI / ML',
  'Analytics',
  'UI/UX'
]

const categoryConfig = {
  VLSI: { color: '#00d9ff', icon: Cpu },
  Embedded: { color: '#22c55e', icon: CircuitBoard },
  Antenna: { color: '#915eff', icon: RadioTower },
  'AI / ML': { color: '#ec4899', icon: Brain },
  Analytics: { color: '#f59e0b', icon: BarChart3 },
  'UI/UX': { color: '#38bdf8', icon: Palette }
}

const asset = (name) =>
  `${import.meta.env.BASE_URL}projects/${name}`

const projects = [
  {
    id: 1,
    title: 'INT8 Neural Network Accelerator',
    category: 'VLSI',
    categories: ['VLSI', 'AI / ML'],
    featured: true,
    status: 'Simulation Verified',
    image: 'int8.jpg',
    description:
      'Hardware-oriented neural network accelerator for handwritten digit recognition using 8-bit integer arithmetic.',
    objective:
      'Design an efficient digital architecture for neural network inference.',
    technologies: [
      'Verilog HDL',
      'Xilinx Vivado',
      'Python',
      'Machine Learning',
      'INT8'
    ],
    features: [
      '784 input neurons',
      '32 hidden neurons and 10 output neurons',
      '8-bit quantized weights',
      'Multiply-accumulate architecture',
      'Parallel neuron computation',
      'Python and RTL verification'
    ],
    results: [
      '100 test predictions with zero mismatches in the reported RTL test',
      '100 MHz timing target achieved in the reported design',
      'Reduced latency from 25,577 to 6,666 clock cycles in the parallel version',
      'Approximately 3.8x cycle-count speedup'
    ],
    github: 'https://github.com/ragupathysasikumar06-kdr'
  },
  {
    id: 2,
    title: 'Emergency Communicator Without Internet',
    category: 'Embedded',
    featured: true,
    status: 'Prototype Testing',
    image: 'emergency.jpg',
    description:
      'Offline emergency communication system using LoRa and GPS for SOS messaging.',
    objective:
      'Enable emergency alerts in locations where internet and mobile networks are unavailable.',
    technologies: [
      'ESP32',
      'LoRa SX1278',
      'GPS NEO-6M',
      'OLED',
      'Embedded C',
      'Arduino IDE'
    ],
    features: [
      'Internet-independent communication architecture',
      'SOS alert generation',
      'GPS coordinate extraction',
      'OLED status display',
      'Node-based communication'
    ],
    results: [
      'ESP32 initialization tested',
      'SOS alert output demonstrated',
      'GPS NMEA data received and processed',
      'End-to-end field range requires validation'
    ],
    github: ''
  },
  {
    id: 3,
    title: 'AMC-Backed Flexible Dual-Band WBAN Antenna',
    category: 'Antenna',
    featured: true,
    status: 'Final Year Project',
    image: 'amc-antenna.jpg',
    description:
      'AI-assisted multi-objective optimization of an AMC-backed flexible dual-band antenna for wearable communication.',
    objective:
      'Investigate wearable antenna performance and reduce backward radiation using an artificial magnetic conductor.',
    technologies: [
      'CST Studio Suite',
      'AMC',
      'WBAN',
      'RO4003C',
      'RF Engineering'
    ],
    features: [
      'Target frequencies of 2.4 GHz and 5.8 GHz',
      'Artificial magnetic conductor backing',
      'Flexible wearable antenna architecture',
      'On-body performance analysis',
      'Bending analysis'
    ],
    results: [
      'Reported simulated gain of 5.69 dBi',
      'Reported S11 of -6.998 dB near 2.45 GHz',
      'Reported VSWR of 2.62',
      'Impedance matching requires further optimization'
    ],
    github: ''
  },
  {
    id: 4,
    title: 'DSEC Transport App',
    category: 'UI/UX',
    featured: true,
    status: 'UI Designed',
    image: 'dsec-transport.jpg',
    description:
      'Digital college transport management application for students and administrators.',
    objective:
      'Simplify college bus attendance, student management and transport reporting.',
    technologies: [
      'Figma',
      'FlutterFlow',
      'UI/UX Design',
      'Prototyping'
    ],
    features: [
      'Student dashboard',
      'Bus assignment interface',
      'Attendance management',
      'Live tracking interface',
      'Admin dashboard',
      'Daily and monthly reports'
    ],
    results: [
      '15-screen UI/UX design prepared',
      'Mobile and admin interfaces designed',
      'Functional backend integration in development'
    ],
    github: ''
  },
  {
    id: 5,
    title: 'Smart Energy Management System',
    category: 'Embedded',
    status: 'Prototype',
    image: 'energy.jpg',
    description:
      'Microcontroller-based energy monitoring and appliance control system.',
    objective:
      'Explore intelligent electricity management and reduce unnecessary energy consumption.',
    technologies: [
      'Microcontroller',
      'Embedded C',
      'Arduino IDE',
      'Relay',
      'IoT'
    ],
    features: [
      'Appliance control',
      'Energy management logic',
      'Relay switching',
      'Remote monitoring architecture'
    ],
    results: [
      'Control logic and prototype prepared',
      'Energy-saving performance requires measurement'
    ],
    github: ''
  },
  {
    id: 6,
    title: 'Traffic Light Controller',
    category: 'VLSI',
    status: 'Simulation Verified',
    image: 'traffic-light.jpg',
    description:
      'Digital traffic signal controller implemented using a finite state machine.',
    objective:
      'Develop and verify sequential digital control logic using Verilog HDL.',
    technologies: [
      'Verilog HDL',
      'Xilinx Vivado',
      'ModelSim',
      'FSM',
      'Testbench'
    ],
    features: [
      'RED, YELLOW and GREEN states',
      'Clock-based timing control',
      'Reset functionality',
      'State transition logic',
      'Functional testbench'
    ],
    results: [
      'RTL design implemented',
      'Simulation waveforms validated'
    ],
    github: ''
  },
  {
    id: 7,
    title: '2.45 GHz Microstrip Patch Antenna',
    category: 'Antenna',
    status: 'Simulation Project',
    image: 'patch-antenna.jpg',
    description:
      'Microstrip patch antenna designed for Wi-Fi and IoT communication applications.',
    objective:
      'Study antenna geometry, impedance matching and radiation characteristics.',
    technologies: [
      'CST Studio Suite',
      'Microstrip Antenna',
      'RF Design',
      'FR-4'
    ],
    features: [
      '2.45 GHz target frequency',
      'Microstrip feed design',
      'S-parameter analysis',
      'Radiation pattern analysis',
      'Parametric optimization'
    ],
    results: [
      'Antenna geometry designed and simulated',
      'Resonant frequency tuning investigated'
    ],
    github: ''
  },
  {
    id: 8,
    title: 'AI-Based Non-Invasive Anemia Detection',
    category: 'AI / ML',
    status: 'Research Prototype',
    image: 'anemia.jpg',
    description:
      'Image-based machine learning research prototype for anemia screening with explainable AI.',
    objective:
      'Explore non-invasive image classification using nail-bed and eye conjunctiva images.',
    technologies: [
      'Python',
      'Machine Learning',
      'OpenCV',
      'Grad-CAM',
      'Explainable AI'
    ],
    features: [
      'Image preprocessing',
      'Image classification',
      'Explainable AI heatmaps',
      'Diagnostic research dashboard'
    ],
    results: [
      'Grad-CAM visualization explored',
      'Research dashboard prepared',
      'Not clinically validated for diagnosis'
    ],
    github: ''
  },
  {
    id: 9,
    title: 'IoT Smart Power Protection System',
    category: 'Embedded',
    status: 'Hackathon Concept',
    image: 'power-protection.jpg',
    description:
      'IoT-based smart power protection and remote appliance management system.',
    objective:
      'Propose intelligent electrical appliance protection and remote monitoring.',
    technologies: [
      'ESP32',
      'IoT',
      'Blynk',
      'Sensors',
      'Relay'
    ],
    features: [
      'Remote appliance management',
      'Electrical parameter monitoring',
      'Protection logic',
      'Mobile application interface'
    ],
    results: [
      'MSME hackathon proposal prepared',
      'System architecture and component plan developed'
    ],
    github: ''
  },
  {
    id: 10,
    title: 'Smart Bike Safety System',
    category: 'Embedded',
    status: 'Design Concept',
    image: 'bike-safety.jpg',
    description:
      'Electronic safety assistance concept for motorcycle riders.',
    objective:
      'Explore blind-spot detection and rider warning mechanisms.',
    technologies: [
      'Microcontroller',
      'Sensors',
      'Embedded C'
    ],
    features: [
      'Blind-spot monitoring concept',
      'Sensor-based detection',
      'Rider alert mechanism'
    ],
    results: [
      'System concept prepared',
      'Real-world safety validation pending'
    ],
    github: ''
  },
  {
    id: 11,
    title: 'Smart Power Saving System',
    category: 'Embedded',
    status: 'Project Concept',
    image: 'power-saving.jpg',
    description:
      'Automated electrical appliance control for reducing unnecessary power usage.',
    objective:
      'Explore automatic power management in residential environments.',
    technologies: [
      'Arduino',
      'Sensors',
      'Relay',
      'Embedded C'
    ],
    features: [
      'Automatic appliance switching',
      'Sensor-based control',
      'Power-saving logic'
    ],
    results: [
      'Control architecture proposed'
    ],
    github: ''
  },
  {
    id: 12,
    title: 'Line Follower Robot',
    category: 'Embedded',
    status: 'Mini Project',
    image: 'robot.jpg',
    description:
      'Sensor-based robotic navigation using automatic line tracking.',
    objective:
      'Understand sensor interfacing and motor control.',
    technologies: [
      'Arduino',
      'IR Sensors',
      'Motor Driver',
      'Embedded C'
    ],
    features: [
      'Line detection',
      'Motor control',
      'Direction correction',
      'Autonomous navigation logic'
    ],
    results: [
      'Mini-project experience in robotic control'
    ],
    github: ''
  },
  {
    id: 13,
    title: 'IoT Railway Crack Detection',
    category: 'Embedded',
    status: 'Design Concept',
    image: 'railway.jpg',
    description:
      'Sensor-based railway track inspection and fault reporting concept.',
    objective:
      'Explore automated detection and remote reporting of track defects.',
    technologies: [
      'IoT',
      'Microcontroller',
      'Sensors',
      'Wireless Communication'
    ],
    features: [
      'Track monitoring concept',
      'Fault detection architecture',
      'Remote alert generation'
    ],
    results: [
      'Conceptual system architecture prepared',
      'Field testing pending'
    ],
    github: ''
  },
  {
    id: 14,
    title: 'Student Placement Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'placement.jpg',
    description:
      'Interactive dashboard for analyzing student placement performance.',
    objective:
      'Visualize placement trends across students, departments and companies.',
    technologies: [
      'Power BI',
      'Excel',
      'DAX',
      'Power Query'
    ],
    features: [
      'Department-wise analysis',
      'Company-wise placement insights',
      'Gender-based filters',
      'Interactive slicers'
    ],
    results: [
      'Interactive placement dashboard created'
    ],
    github: ''
  },
  {
    id: 15,
    title: 'Amazon Prime Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'amazon.jpg',
    description:
      'Streaming content analytics dashboard for exploring movies and television shows.',
    objective:
      'Identify content distribution and entertainment catalog trends.',
    technologies: [
      'Power BI',
      'DAX',
      'Power Query',
      'Excel'
    ],
    features: [
      'Genre analysis',
      'Ratings analysis',
      'Director analysis',
      'Content distribution'
    ],
    results: [
      'Interactive content analytics dashboard created'
    ],
    github: ''
  },
  {
    id: 16,
    title: 'Adventure Works Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'adventure.jpg',
    description:
      'Business intelligence dashboard using the Adventure Works dataset.',
    objective:
      'Analyze business performance and sales-related information.',
    technologies: [
      'Power BI',
      'DAX',
      'Data Modeling',
      'Power Query'
    ],
    features: [
      'Business performance visualization',
      'Product analysis',
      'Interactive reporting',
      'Data modeling'
    ],
    results: [
      'Business analytics dashboard created'
    ],
    github: ''
  },
  {
    id: 17,
    title: 'IPL Analytics Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'ipl.jpg',
    description:
      'Interactive cricket analytics dashboard for exploring IPL season results.',
    objective:
      'Visualize team performance and tournament statistics.',
    technologies: [
      'Power BI',
      'Excel',
      'DAX'
    ],
    features: [
      'Season selection',
      'Champion and runner-up analysis',
      'Team performance',
      'Points table visualization'
    ],
    results: [
      'Interactive IPL dashboard created'
    ],
    github: ''
  },
  {
    id: 18,
    title: 'HR Analytics Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'hr.jpg',
    description:
      'Human resource analytics dashboard for exploring workforce information.',
    objective:
      'Present employee-related data through interactive business intelligence.',
    technologies: [
      'Power BI',
      'Excel',
      'DAX',
      'Power Query'
    ],
    features: [
      'Workforce visualization',
      'Employee data analysis',
      'Interactive filters',
      'HR reporting'
    ],
    results: [
      'HR analytics dashboard created'
    ],
    github: ''
  }
]

/* PROJECT IMAGE WITH AUTOMATIC FALLBACK */

function ProjectImage({ project }) {

  const [failed, setFailed] = useState(false)

  const Icon = categoryConfig[project.category].icon

  return (

    <div className="project-image">

      {!failed ? (

        <img
          src={asset(project.image)}
          alt={`${project.title} project`}
          loading="lazy"
          onError={() => setFailed(true)}
        />

      ) : (

        <div className="project-image-fallback">

          <div className="project-grid-background" />

          <div className="project-image-ring ring-one" />
          <div className="project-image-ring ring-two" />

          <Icon size={72} strokeWidth={1.2} />

          <span>{project.category}</span>

        </div>

      )}

      <div className="project-image-overlay" />

      {project.featured && (
        <span className="project-featured">
          <Zap size={12} />
          Featured
        </span>
      )}

      <span className="project-id">
        {String(project.id).padStart(2, '0')}
      </span>

    </div>

  )

}

/* INTERACTIVE 3D PROJECT CARD */

function ProjectCard({ project, onOpen }) {

  const color = categoryConfig[project.category].color

  function handleMove(event) {

    if (window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches) return

    if (event.pointerType !== 'mouse') return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const rotateY = ((x / rect.width) - 0.5) * 12
    const rotateX = (0.5 - (y / rect.height)) * 12

    card.style.setProperty('--rx', `${rotateX}deg`)
    card.style.setProperty('--ry', `${rotateY}deg`)

  }

  function resetTilt(event) {

    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')

  }

  return (

    <motion.div
      className="project-card-wrapper"
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >

      <article
        className="project-card"
        style={{ '--project-color': color }}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
      >

        <ProjectImage project={project} />

        <div className="project-card-content">

          <div className="project-meta">

            <span className="project-category">
              {project.category}
            </span>

            <span className="project-status">
              {project.status}
            </span>

          </div>

          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <div className="project-tags">

            {project.technologies.slice(0, 4).map(tech => (
              <span key={tech}>{tech}</span>
            ))}

            {project.technologies.length > 4 && (
              <span>
                +{project.technologies.length - 4}
              </span>
            )}

          </div>

          <div className="project-card-footer">

            <button
              type="button"
              className="project-explore"
              onClick={() => onOpen(project)}
            >
              Explore Project
              <ArrowUpRight size={17} />
            </button>

            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-code-link"
                aria-label={`${project.title} source code`}
              >
                <Code2 size={20} />
              </a>

            )}

          </div>

        </div>

      </article>

    </motion.div>

  )

}

/* PROJECT DETAILS POPUP */

function ProjectModal({ project, onClose }) {

  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  const color = categoryConfig[project.category].color
  const Icon = categoryConfig[project.category].icon

  useEffect(() => {

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    closeRef.current?.focus()

    function handleKey(event) {

      if (event.key === 'Escape') {
        onClose()
      }

      if (event.key === 'Tab') {

        const elements = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex="0"]'
        )

        if (!elements?.length) return

        const first = elements[0]
        const last = elements[elements.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault()
          first.focus()
        }

      }

    }

    window.addEventListener('keydown', handleKey)

    return () => {

      document.body.style.overflow = previousOverflow

      window.removeEventListener('keydown', handleKey)

      previousFocus?.focus()

    }

  }, [onClose])

  return (

    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="project-modal"
        style={{ '--project-color': color }}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        onClick={event => event.stopPropagation()}
      >

        <button
          ref={closeRef}
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={23} />
        </button>

        <ProjectImage project={project} />

        <div className="project-modal-content">

          <div className="project-modal-icon">
            <Icon size={32} />
          </div>

          <p className="project-modal-label">
            {project.category} / {project.status}
          </p>

          <h2 id="project-modal-title">
            {project.title}
          </h2>

          <p className="project-modal-description">
            {project.description}
          </p>

          <div className="project-detail-block">

            <h3>
              <Target size={21} />
              Project Objective
            </h3>

            <p>{project.objective}</p>

          </div>

          <div className="project-detail-block">

            <h3>
              <Layers size={21} />
              Technologies Used
            </h3>

            <div className="project-tags">

              {project.technologies.map(tech => (
                <span key={tech}>{tech}</span>
              ))}

            </div>

          </div>

          <div className="project-detail-block">

            <h3>
              <Cpu size={21} />
              Key Features
            </h3>

            <ul>

              {project.features.map(feature => (
                <li key={feature}>
                  <CheckCircle size={16} />
                  <span>{feature}</span>
                </li>
              ))}

            </ul>

          </div>

          <div className="project-detail-block">

            <h3>
              <BarChart3 size={21} />
              Results & Progress
            </h3>

            <ul>

              {project.results.map(result => (
                <li key={result}>
                  <ArrowUpRight size={16} />
                  <span>{result}</span>
                </li>
              ))}

            </ul>

          </div>

          <div className="project-modal-actions">

            {project.github ? (

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                <Code2 size={19} />
                View Source Code
              </a>

            ) : (

              <span className="repository-note">
                Repository link not yet published
              </span>

            )}

            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Close Project
            </button>

          </div>

        </div>

      </motion.div>

    </motion.div>

  )

}

/* MAIN PROJECT GALLERY */

export default function Projects() {

  const [activeCategory, setActiveCategory] =
    useState('All Projects')

  const [selectedProject, setSelectedProject] =
    useState(null)

  const [showAll, setShowAll] = useState(false)

  const filteredProjects = projects.filter(project =>

    activeCategory === 'All Projects' ||
    project.category === activeCategory ||
    project.categories?.includes(activeCategory)

  )

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6)

  return (

    <section id="projects" className="projects-section">

      <div className="projects-glow" />

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <p className="welcome">
          03 / ENGINEERING INNOVATIONS
        </p>

        <h2>
          Ideas into <span className="gradient-text">Reality.</span>
        </h2>

        <p>
          A collection of my engineering projects across
          hardware, software and intelligent systems.
        </p>

      </motion.div>

      <div className="project-stats">

        <div>
          <strong>{projects.length}</strong>
          <span>Projects & Concepts</span>
        </div>

        <div>
          <strong>6</strong>
          <span>Engineering Domains</span>
        </div>

        <div>
          <strong>
            {projects.filter(project => project.featured).length}
          </strong>
          <span>Featured Projects</span>
        </div>

      </div>

      <div className="project-filters">

        {categories.map(category => (

          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            className={`project-filter ${
              activeCategory === category ? 'active' : ''
            }`}
            onClick={() => {
              setActiveCategory(category)
              setShowAll(false)
            }}
          >

            {category}

          </button>

        ))}

      </div>

      <div className="project-count" aria-live="polite">

        Showing {visibleProjects.length} of {filteredProjects.length} projects

      </div>

      <motion.div className="project-grid" layout>

        <AnimatePresence mode="popLayout">

          {visibleProjects.map(project => (

            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
            />

          ))}

        </AnimatePresence>

      </motion.div>

      {filteredProjects.length > 6 && (

        <div className="project-load-more">

          <button
            type="button"
            className="secondary-button"
            onClick={() => setShowAll(value => !value)}
          >

            {showAll
              ? 'Show Fewer Projects'
              : `View All ${filteredProjects.length} Projects`}

            <ArrowUpRight size={18} />

          </button>

        </div>

      )}

      <AnimatePresence>

        {selectedProject && (

          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

        )}

      </AnimatePresence>

    </section>

  )

}
