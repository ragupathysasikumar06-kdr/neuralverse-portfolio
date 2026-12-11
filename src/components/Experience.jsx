
import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'motion/react'

import {
  Cpu,
  CircuitBoard,
  RadioTower,
  Code,
  BarChart3,
  Brain,
  Award,
  Calendar,
  Building2,
  GraduationCap,
  ArrowUpRight,
  Download,
  Eye,
  X,
  Wifi,
  CheckCircle
} from 'lucide-react'

import './Experience.css'

// ==========================================
// INTERNSHIPS AND TRAINING
// ==========================================

const experiences = [
  {
    id: 1,
    role: 'Data Analytics Trainee',
    company: 'ICT Academy – Infosys Foundation',
    duration: 'September 2026 – October 2026',
    type: '100-Hour Training',
    domain: 'Data Analytics',
    color: '#f59e0b',
    icon: BarChart3,

    description:
      'Completed a 100-hour Data Analytics training program sponsored by Infosys Foundation under its CSR initiative.',

    highlights: [
      '80 hours of technical training',
      '20 hours of soft skills training',
      'Data cleaning and transformation',
      'Interactive Power BI dashboard development',
      'Practical data analytics projects'
    ],

    skills: [
      'Power BI',
      'SQL',
      'Excel',
      'DAX',
      'Power Query',
      'Data Visualization'
    ]
  },

  {
    id: 2,
    role: 'VLSI Intern',
    company: 'UptoSkills',
    duration: 'July 2026 – October 2026',
    type: 'Internship',
    domain: 'VLSI Design',
    color: '#00d9ff',
    icon: Cpu,

    description:
      'Worked on RTL design tasks and studied digital system architecture and ASIC design flow.',

    highlights: [
      'RTL architecture and top-level system design',
      'ADC interface and sensor data acquisition',
      'Digital MPPT algorithm',
      'PWM generator design',
      'Fault detection and protection logic',
      'Rectenna output monitoring',
      'ASIC flow studies'
    ],

    skills: [
      'Verilog HDL',
      'RTL Design',
      'Digital Electronics',
      'PWM',
      'ASIC Flow',
      'Vivado'
    ]
  },

  {
    id: 3,
    role: 'Telecommunication Training',
    company: 'BSNL',
    duration: 'June 2026 – July 2026',
    type: 'Industrial Training',
    domain: 'Telecommunication',
    color: '#915eff',
    icon: RadioTower,

    description:
      'Industrial training focused on telecommunication and networking fundamentals.',

    highlights: [
      'Telecommunication fundamentals',
      'Networking concepts',
      'Communication system fundamentals'
    ],

    skills: [
      'Telecommunication',
      'Networking',
      'Communication Systems'
    ]
  },

  {
    id: 4,
    role: 'Embedded Systems Intern',
    company: 'Emertz Technology',
    duration: 'June 2026 – July 2026',
    type: 'Internship',
    domain: 'Embedded Systems',
    color: '#22c55e',
    icon: CircuitBoard,

    description:
      'Developed practical knowledge of microcontrollers, sensor interfacing and IoT applications.',

    highlights: [
      'Arduino and ESP32 programming',
      'Sensor and actuator interfacing',
      'Embedded system development',
      'IoT application fundamentals'
    ],

    skills: [
      'Embedded C',
      'Arduino',
      'ESP32',
      'Sensors',
      'IoT'
    ]
  },

  {
    id: 5,
    role: 'C Programming Intern',
    company: 'SkillBit Technology',
    duration: 'May 2026 – July 2026',
    type: 'Internship',
    domain: 'Programming',
    color: '#38bdf8',
    icon: Code,

    description:
      'Improved programming fundamentals through practical coding exercises and project tasks.',

    highlights: [
      'C programming fundamentals',
      'Algorithm development',
      'Problem-solving techniques',
      'Program debugging',
      'Project documentation'
    ],

    skills: [
      'C Programming',
      'Algorithms',
      'Debugging',
      'Problem Solving'
    ]
  },

  {
    id: 6,
    role: 'VLSI Intern',
    company: 'TopGrade Innovation',
    duration: 'April 2026 – June 2026',
    type: 'Internship',
    domain: 'VLSI Design',
    color: '#00d9ff',
    icon: Cpu,

    description:
      'Gained foundational experience in digital circuit design, RTL coding and FPGA simulation.',

    highlights: [
      'VLSI design fundamentals',
      'Verilog HDL programming',
      'RTL design and simulation',
      'Digital circuit design',
      'Functional verification fundamentals'
    ],

    skills: [
      'Verilog HDL',
      'Xilinx Vivado',
      'FPGA',
      'RTL Design',
      'Digital Electronics'
    ]
  },

  {
    id: 7,
    role: 'VLSI for Beginners',
    company: 'NIELIT',

    fullCompany:
      'National Institute of Electronics and Information Technology',

    duration: 'February 2026 – March 2026',
    type: 'Technical Training',
    domain: 'VLSI Design',
    color: '#ec4899',
    icon: Cpu,

    description:
      'Completed foundational training in Very Large Scale Integration design.',

    highlights: [
      'Introduction to VLSI technology',
      'Foundational VLSI design concepts'
    ],

    skills: [
      'VLSI Fundamentals',
      'Digital Electronics',
      'IC Design'
    ]
  },

  {
    id: 8,
    role: 'Embedded Systems Intern',
    company: 'Codebind Technologies',
    duration: 'June 2025 – July 2025',
    type: 'Internship',
    domain: 'Embedded Systems',
    color: '#22c55e',
    icon: CircuitBoard,

    description:
      'Training in embedded systems and hardware-software integration.',

    highlights: [
      'Embedded systems fundamentals',
      'Microcontroller concepts',
      'Embedded programming fundamentals'
    ],

    skills: [
      'Embedded Systems',
      'Microcontrollers',
      'Embedded Programming'
    ]
  }
]

// ==========================================
// CERTIFICATIONS
// ==========================================

// Add original certificate files inside
// public/certificates/
//
// Example:
// file: 'data-analytics.jpg'
//
// Keep file: '' until the file is available.

const certificates = [
  {
    id: 1,
    title: '100-Hour Data Analytics',
    organization: 'ICT Academy – Infosys Foundation',
    category: 'Data Analytics',
    date: 'September – October 2026',
    color: '#f59e0b',
    icon: BarChart3,
    file: '',

    description:
      '100-hour Data Analytics training program including technical and soft skills training.'
  },

  {
    id: 2,
    title: 'IoT and Applications',
    organization: 'NPTEL',
    category: 'Embedded Systems',
    date: '',
    color: '#22c55e',
    icon: Wifi,
    file: 'nptel-iot.pdf',

    description:
      'Course covering Internet of Things concepts and applications.'
  },

  {
    id: 3,
    title: 'VLSI Design Training',
    organization: 'TopGrade Innovation',
    category: 'VLSI',
    date: 'April – June 2026',
    color: '#00d9ff',
    icon: Cpu,
    file: 'topgrade-vlsi.pdf',

    description:
      'Training in VLSI design and RTL development fundamentals.'
  },

  {
    id: 4,
    title: 'PCB Design',
    organization: 'Simplilearn',
    category: 'Embedded Systems',
    date: '',
    color: '#22c55e',
    icon: CircuitBoard,
    file: 'pcb-design.pdf',

    description:
      'Foundational learning in printed circuit board design.'
  },

  {
    id: 5,
    title: 'Embedded Systems',
    organization: 'Simplilearn',
    category: 'Embedded Systems',
    date: '',
    color: '#38bdf8',
    icon: CircuitBoard,
    file: '',

    description:
      'Course covering embedded system fundamentals.'
  },

  {
    id: 6,
    title: 'C Programming',
    organization: 'Programming Hub',
    category: 'Programming',
    date: '',
    color: '#915eff',
    icon: Code,
    file: 'c-programming.pdf',

    description:
      'Learning in C programming and software development fundamentals.'
  },

  {
    id: 7,
    title: 'MATLAB',
    organization: 'Programming Hub',
    category: 'Programming',
    date: '',
    color: '#f59e0b',
    icon: BarChart3,
    file: 'matlab.pdf',

    description:
      'Foundational learning in MATLAB programming and numerical computing.'
  },

  {
    id: 8,
    title: 'Prompt Engineering',
    organization: 'Analytics Vidhya',
    category: 'Artificial Intelligence',
    date: '',
    color: '#ec4899',
    icon: Brain,
    file: 'prompt-engineering.pdf',

    description:
      'Learning in prompt design and interaction with generative AI systems.'
  },

  {
    id: 9,
    title: 'VLSI for Beginners',
    organization: 'NIELIT',
    category: 'VLSI',
    date: 'February 2026',
    color: '#00d9ff',
    icon: Cpu,
    file: 'nielit-vlsi-feb.pdf',

    description:
      'Foundational training in Very Large Scale Integration technology.'
  },

  {
    id: 10,
    title: 'VLSI for Beginners',
    organization: 'NIELIT',
    category: 'VLSI',
    date: 'March 2026',
    color: '#00d9ff',
    icon: Cpu,
    file: 'nielit-vlsi-mar.pdf',

    description:
      'Foundational training in Very Large Scale Integration technology.'
  }
]

// ==========================================
// CERTIFICATE FILTER CATEGORIES
// ==========================================

const certificateCategories = [
  'All Certificates',
  'VLSI',
  'Embedded Systems',
  'Data Analytics',
  'Programming',
  'Artificial Intelligence'
]

// ==========================================
// CERTIFICATE FILE PATH
// ==========================================

const certificateURL = (file) =>
  `${import.meta.env.BASE_URL}certificates/${encodeURIComponent(file)}`

// ==========================================
// 3D CARD TILT EFFECT
// ==========================================

function handleTilt(event) {
  if (event.pointerType !== 'mouse') return

  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    return
  }

  const card = event.currentTarget
  const rect = card.getBoundingClientRect()

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  const rotateX = (0.5 - y / rect.height) * 10
  const rotateY = (x / rect.width - 0.5) * 10

  card.style.setProperty(
    '--exp-rx',
    `${rotateX}deg`
  )

  card.style.setProperty(
    '--exp-ry',
    `${rotateY}deg`
  )
}

function resetTilt(event) {
  event.currentTarget.style.setProperty(
    '--exp-rx',
    '0deg'
  )

  event.currentTarget.style.setProperty(
    '--exp-ry',
    '0deg'
  )
}

// ==========================================
// EXPERIENCE TIMELINE CARD
// ==========================================

function ExperienceCard({ experience, index }) {
  const [expanded, setExpanded] = useState(false)

  const reducedMotion = useReducedMotion()

  const Icon = experience.icon

  return (
    <motion.article
      className={`exp-timeline-item ${
        index % 2 === 0 ? 'exp-left' : 'exp-right'
      }`}
      style={{
        '--exp-color': experience.color
      }}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              x: index % 2 === 0 ? -35 : 35
            }
      }
      whileInView={{
        opacity: 1,
        x: 0
      }}
      viewport={{
        once: true,
        amount: 0.15
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.5
      }}
    >

      {/* TIMELINE NODE */}

      <div className="exp-timeline-node">
        <Icon size={24} />
      </div>

      {/* EXPERIENCE CARD */}

      <div className="exp-card-perspective">

        <div
          className="exp-career-card"
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >

          <div className="exp-card-top">

            <div className="exp-company-icon">
              <Icon size={30} />
            </div>

            <span className="exp-type">
              {experience.type}
            </span>

          </div>

          <div className="exp-date">
            <Calendar size={14} />
            {experience.duration}
          </div>

          <h3>{experience.role}</h3>

          <div className="exp-company">
            <Building2 size={16} />
            {experience.company}
          </div>

          {experience.fullCompany && (
            <p className="exp-full-company">
              {experience.fullCompany}
            </p>
          )}

          <p className="exp-description">
            {experience.description}
          </p>

          {/* SKILLS */}

          <div className="exp-skill-tags">

            {experience.skills.map(skill => (
              <span key={skill}>
                {skill}
              </span>
            ))}

          </div>

          {/* EXPAND BUTTON */}

          <button
            type="button"
            className="exp-details-button"
            aria-expanded={expanded}
            aria-controls={`exp-details-${experience.id}`}
            onClick={() =>
              setExpanded(value => !value)
            }
          >

            {expanded
              ? 'Hide Training Details'
              : 'View Training Details'}

            <ArrowUpRight
              size={17}
              className={
                expanded ? 'exp-arrow-active' : ''
              }
            />

          </button>

          {/* EXPANDABLE TRAINING DETAILS */}

          <AnimatePresence initial={false}>

            {expanded && (

              <motion.div
                id={`exp-details-${experience.id}`}
                className="exp-expanded"
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.25
                }}
              >

                <h4>Training Highlights</h4>

                {experience.highlights.map(item => (

                  <div
                    className="exp-highlight"
                    key={item}
                  >

                    <CheckCircle size={15} />

                    <span>{item}</span>

                  </div>

                ))}

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

    </motion.article>
  )
}

// ==========================================
// CERTIFICATE CARD
// ==========================================

function CertificateCard({
  certificate,
  onOpen
}) {

  const Icon = certificate.icon

  const [imageError, setImageError] =
    useState(false)

  const reducedMotion = useReducedMotion()

  const isImage =
    certificate.file &&
    !certificate.file.toLowerCase().endsWith('.pdf')

  return (

    <motion.article
      className="exp-cert-wrapper"
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 25
            }
      }
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.4
      }}
      style={{
        '--exp-color': certificate.color
      }}
    >

      <div
        className="exp-cert-card"
        onPointerMove={handleTilt}
        onPointerLeave={resetTilt}
      >

        {/* CERTIFICATE IMAGE */}

        <div className="exp-cert-image">

          {isImage && !imageError ? (

            <img
              src={certificateURL(certificate.file)}
              alt={certificate.title}
              loading="lazy"
              onError={() => setImageError(true)}
            />

          ) : (

            <div className="exp-cert-placeholder">

              <Icon size={48} />

              <span>NEURALVERSE</span>

              <small>
                {certificate.file ? 'PROFESSIONAL CREDENTIAL' : 'CERTIFICATE AWAITED'}
              </small>

            </div>

          )}

          <div className="exp-cert-award">
            <Award size={18} />
          </div>

        </div>

        {/* CERTIFICATE INFORMATION */}

        <div className="exp-cert-content">

          <span className="exp-cert-category">
            {certificate.category}
          </span>

          <h3>{certificate.title}</h3>

          <p>{certificate.organization}</p>

          {certificate.date && (

            <div className="exp-cert-date">

              <Calendar size={13} />

              {certificate.date}

            </div>

          )}

          <button
            type="button"
            className="exp-cert-button"
            disabled={!certificate.file}
            onClick={() => onOpen(certificate)}
          >

            <Eye size={17} />

            {certificate.file ? 'View Certificate' : 'Certificate Awaited'}

            <ArrowUpRight size={16} />

          </button>

        </div>

      </div>

    </motion.article>

  )
}

// ==========================================
// CERTIFICATE PREVIEW MODAL
// ==========================================

function CertificateModal({
  certificate,
  onClose
}) {

  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  const [fileError, setFileError] =
    useState(false)

  const reducedMotion = useReducedMotion()

  const Icon = certificate.icon

  const isPDF =
    certificate.file &&
    certificate.file.toLowerCase().endsWith('.pdf')

  // CHECK WHETHER CERTIFICATE FILE EXISTS

  useEffect(() => {

    if (!certificate.file) return

    const controller = new AbortController()

    fetch(certificateURL(certificate.file), {
      method: 'HEAD',
      signal: controller.signal
    })
      .then(response => {

        const contentType =
          response.headers.get('content-type') || ''

        if (
          !response.ok ||
          contentType.includes('text/html')
        ) {
          setFileError(true)
        }

      })
      .catch(error => {

        if (error.name !== 'AbortError') {
          setFileError(true)
        }

      })

    return () => controller.abort()

  }, [certificate.file])

  // KEYBOARD ACCESSIBILITY

  useEffect(() => {

    const previousFocus =
      document.activeElement

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    closeRef.current?.focus()

    function handleKeyDown(event) {

      if (event.key === 'Escape') {
        onClose()
      }

      if (event.key === 'Tab') {

        const elements =
          dialogRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex="0"]'
          )

        if (!elements?.length) return

        const first = elements[0]

        const last =
          elements[elements.length - 1]

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {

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

    document.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {

      document.body.style.overflow =
        previousOverflow

      document.removeEventListener(
        'keydown',
        handleKeyDown
      )

      previousFocus?.focus()

    }

  }, [onClose])

  return createPortal(

    <div
      className="exp-modal-overlay"
      onClick={onClose}
    >

      <motion.div
        ref={dialogRef}
        className="exp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp-modal-title"
        style={{
          '--exp-color': certificate.color
        }}
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.95
              }
        }
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.2
        }}
        onClick={event =>
          event.stopPropagation()
        }
      >

        {/* MODAL HEADER */}

        <div className="exp-modal-header">

          <div>

            <span className="exp-modal-label">
              PROFESSIONAL CREDENTIAL
            </span>

            <h2 id="exp-modal-title">
              {certificate.title}
            </h2>

            <p>
              {certificate.organization}
            </p>

          </div>

          <button
            ref={closeRef}
            type="button"
            className="exp-close-button"
            aria-label="Close certificate preview"
            onClick={onClose}
          >

            <X size={24} />

          </button>

        </div>

        {/* ORIGINAL CERTIFICATE PREVIEW */}

        <div className="exp-modal-preview">

          {certificate.file && !fileError ? (

            isPDF ? (

              <iframe
                src={certificateURL(certificate.file)}
                title={certificate.title}
                tabIndex={-1}
              />

            ) : (

              <img
                src={certificateURL(certificate.file)}
                alt={`${certificate.title} certificate`}
                onError={() => setFileError(true)}
              />

            )

          ) : (

            <div className="exp-modal-placeholder">

              <Icon size={65} />

              <h3>{certificate.title}</h3>

              <p>{certificate.organization}</p>

              <span>

                {fileError
                  ? 'Certificate file could not be loaded.'
                  : 'Original certificate not uploaded yet.'}

              </span>

            </div>

          )}

        </div>

        {/* CERTIFICATE DESCRIPTION */}

        <div className="exp-modal-description">

          <h3>About this credential</h3>

          <p>{certificate.description}</p>

          {certificate.date && (

            <div className="exp-cert-date">

              <Calendar size={15} />

              {certificate.date}

            </div>

          )}

        </div>

        {/* DOWNLOAD AND OPEN BUTTONS */}

        <div className="exp-modal-actions">

          {certificate.file && !fileError ? (

            <>

              <a
                className="exp-download-button"
                href={certificateURL(certificate.file)}
                download={certificate.file}
              >

                <Download size={18} />

                Download Certificate

              </a>

              <a
                className="exp-open-button"
                href={certificateURL(certificate.file)}
                target="_blank"
                rel="noopener noreferrer"
              >

                <ArrowUpRight size={18} />

                Open Original

              </a>

            </>

          ) : (

            <button
              type="button"
              className="exp-download-button"
              disabled
            >

              <Download size={18} />

              Certificate Not Uploaded

            </button>

          )}

        </div>

      </motion.div>

    </div>,

    document.body

  )
}

// ==========================================
// MAIN EXPERIENCE COMPONENT
// ==========================================

export default function Experience() {

  const [activeCategory, setActiveCategory] =
    useState('All Certificates')

  const [selectedCertificate, setSelectedCertificate] =
    useState(null)

  const reducedMotion = useReducedMotion()

  const closeCertificate = useCallback(() => {
    setSelectedCertificate(null)
  }, [])

  const filteredCertificates =

    activeCategory === 'All Certificates'

      ? certificates

      : certificates.filter(
          certificate =>
            certificate.category === activeCategory
        )

  return (

    <>

      <section
        id="experience"
        className="exp-section"
      >

        <div className="exp-container">

          {/* EXPERIENCE SECTION HEADER */}

          <motion.div
            className="exp-section-header"
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 25
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
          >

            <span className="exp-section-label">
              04 / PROFESSIONAL JOURNEY
            </span>

            <h2>

              Experience Beyond{' '}

              <span>Classrooms.</span>

            </h2>

            <p>

              Building technical expertise through
              industry exposure, practical training
              and continuous learning.

            </p>

          </motion.div>

          {/* EXPERIENCE STATISTICS */}

          <div className="exp-stats-grid">

            <div className="exp-stat-card">

              <Building2 size={26} />

              <strong>

                {String(experiences.length)
                  .padStart(2, '0')}

              </strong>

              <span>
                Internships & Training
              </span>

            </div>

            <div className="exp-stat-card">

              <Award size={26} />

              <strong>

                {String(certificates.filter(certificate => certificate.file).length)
                  .padStart(2, '0')}

              </strong>

              <span>
                Certificates Available
              </span>

            </div>

            <div className="exp-stat-card">

              <GraduationCap size={26} />

              <strong>2025–26</strong>

              <span>
                Professional Journey
              </span>

            </div>

          </div>

          {/* ANIMATED CAREER TIMELINE */}

          <div className="exp-timeline">

            <div className="exp-timeline-line" />

            {experiences.map((experience, index) => (

              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={index}
              />

            ))}

          </div>

          <div className="exp-timeline-end">

            <GraduationCap size={24} />

            <span>
              The journey continues...
            </span>

          </div>

          {/* CERTIFICATIONS SECTION */}

          <div
            id="certifications"
            className="exp-certifications"
          >

            <motion.div
              className="exp-section-header"
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 25
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
            >

              <span className="exp-section-label">

                05 / PROFESSIONAL CREDENTIALS

              </span>

              <h2>

                Learning Never{' '}

                <span>Stops.</span>

              </h2>

              <p>

                Professional certifications and
                technical training across multiple
                engineering domains.

              </p>

            </motion.div>

            {/* CERTIFICATE FILTER BUTTONS */}

            <div className="exp-filter-bar">

              {certificateCategories.map(category => (

                <button
                  key={category}
                  type="button"
                  aria-pressed={
                    activeCategory === category
                  }
                  className={
                    activeCategory === category
                      ? 'exp-filter active'
                      : 'exp-filter'
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >

                  {category}

                </button>

              ))}

            </div>

            {/* CERTIFICATE COUNT */}

            <p
              className="exp-result-count"
              aria-live="polite"
            >

              Showing {filteredCertificates.length}
              {' '}of{' '}
              {certificates.length} credentials · {certificates.filter(c => !c.file).length} awaited

            </p>

            {/* CERTIFICATE GRID */}

            <div className="exp-cert-grid">

              {filteredCertificates.map(certificate => (

                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  onOpen={setSelectedCertificate}
                />

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* CERTIFICATE PREVIEW POPUP */}

      {selectedCertificate && (

        <CertificateModal
          key={selectedCertificate.id}
          certificate={selectedCertificate}
          onClose={closeCertificate}
        />

      )}

    </>

  )
}
