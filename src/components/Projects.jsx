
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
    title: 'INT8 Neural Network Accelerator for Digit Recognition',
    category: 'VLSI',
    categories: ['VLSI', 'AI / ML'],
    featured: true,
    status: 'Simulation Verified',
    image: 'int8.jpg',
    screenshots: [
      ['int8-implementation.webp', 'Implementation summary: +3.522 ns setup slack; estimated 99 mW (low confidence); DRC warnings remain'],
      ['int8-sequential.webp', 'Sequential inference: 25,577 cycles and zero errors in 1,000 score checks'],
      ['int8-parallel.webp', 'Parallel inference: 6,666 cycles per image'],
      ['int8-mac.webp', 'Multiply-accumulate unit test'],
      ['int8-relu.webp', 'ReLU activation test'],
      ['int8-rom.webp', 'ROM memory read test'],
      ['int8-layer1.webp', 'Hidden layer verification'],
      ['int8-device.webp', 'Vivado FPGA device view']
    ],
    metrics: [['3.84×', 'Cycle-count speedup'], ['6,666', 'Parallel cycles'], ['0 / 1,000', 'Score errors']],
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
      'Approximately 3.84x cycle-count speedup (73.94% fewer cycles)',
      'Implementation report: +3.522 ns setup slack, 858 LUTs and 523 flip-flops',
      'Estimated on-chip power: 99 mW (low confidence); 2 critical warnings and 1 warning remain'
    ],
    github: 'https://github.com/ragupathysasikumar06-kdr/int8-nn-accelerator-verilog'
  },
  {
    id: 2,
    title: 'LoRa-Based Emergency Communication System Without Internet',
    category: 'Embedded',
    featured: true,
    status: 'Prototype Testing',
    image: 'emergency.jpg',

screenshots: [
  ['emergency-tx.webp', 'Node 01 - GPS and transmitter simulation'],
  ['emergency-rx.webp', 'Node 02 - Rescue receiver simulation'],
  ['emergency-sos.webp', 'SOS push button activation'],
  ['emergency-oled.webp', 'OLED GPS and communication status'],
  ['emergency-serial.webp', 'Single-board SOS transmission and reception test']
],

metrics: [
  ['2', 'Logical Nodes'],
  ['LoRa', 'Communication'],
  ['GPS', 'Location Data']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/Emergency-Communicator-Without-Internet'
  },
  {
    id: 3,
    title: 'AI-Assisted AMC-Backed Flexible Dual-Band WBAN Antenna',
    category: 'Antenna',
    featured: true,
    status: 'Final Year Project',
    image: 'amc-antenna.jpg',
    screenshots: [
  ['amc-stages.webp', 'Different antenna design stages'],
  ['amc-dimensions.webp', 'Antenna geometry and dimensions'],
  ['amc-stage-s11.webp', 'S11 comparison of antenna stages'],
  ['amc-baseline-efficiency.webp', 'Radiation efficiency without AMC'],
  ['amc-baseline-gain.webp', 'Baseline antenna gain'],
  ['amc-baseline-directivity.webp', 'Baseline antenna directivity'],
  ['amc-baseline-pattern.webp', 'Baseline radiation patterns'],
  ['amc-baseline-current.webp', 'Baseline surface current distribution'],
  ['amc-unit-cell.webp', 'AMC unit cell design'],
  ['amc-reflection-phase.webp', 'AMC reflection phase analysis'],
  ['amc-structure.webp', 'AMC-backed antenna structure'],
  ['amc-s11.webp', 'AMC-backed antenna S11 results'],
  ['amc-efficiency.webp', 'Improved radiation efficiency with AMC'],
  ['amc-vswr.webp', 'Voltage standing wave ratio'],
  ['amc-gain.webp', 'Gain at 2.4 GHz and 5.8 GHz'],
  ['amc-directivity.webp', 'Dual-band directivity analysis'],
  ['amc-pattern.webp', 'Dual-band radiation patterns'],
  ['amc-current.webp', 'AMC surface current distribution'],
  ['amc-tissue.webp', 'Human tissue simulation model'],
  ['amc-sar.webp', 'Specific absorption rate simulation'],
  ['amc-bending.webp', 'Antenna bending configurations'],
  ['amc-bending-s11.webp', 'S11 comparison under bending']
],

metrics: [
  ['2.4 / 5.8', 'GHz Bands'],
  ['88.51%', '2.4 GHz Efficiency'],
  ['92.94%', '5.8 GHz Efficiency']
],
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
    title: 'DSEC Transport – College Bus Management Application',
    category: 'UI/UX',
    featured: true,
    status: 'UI Designed',
    image: 'dsec-transport.jpg',
    screenshots: [
  ['dsec-splash.webp', 'Application splash screen'],
  ['dsec-login.webp', 'Staff login interface'],
  ['dsec-staff-home.webp', 'Staff home dashboard'],
  ['dsec-attendance.webp', 'Student attendance interface'],
  ['dsec-tracking.webp', 'Live bus tracking UI design'],
  ['dsec-admin-dashboard.webp', 'Transport admin dashboard'],
  ['dsec-student-management.webp', 'Student management interface'],
  ['dsec-add-student.webp', 'New student registration'],
  ['dsec-bus-management.webp', 'Bus management dashboard'],
  ['dsec-add-bus.webp', 'Add and edit bus interface'],
  ['dsec-route-management.webp', 'Route management interface'],
  ['dsec-staff-management.webp', 'Staff management interface'],
  ['dsec-reports.webp', 'Attendance reports and analytics'],
  ['dsec-offline-sync.webp', 'Offline attendance sync design'],
  ['dsec-settings.webp', 'Admin settings and profile']
],

metrics: [
  ['15', 'UI Screens'],
  ['5', 'Mobile Screens'],
  ['10', 'Admin Screens']
],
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
    title: 'IoT-Based Smart Energy Management System',
    category: 'Embedded',
    status: 'Prototype',
    image: 'energy.jpg',
    screenshots: [
  ['energy-prototype.webp', 'Complete hardware prototype'],
  ['energy-green.webp', 'Green LED output demonstration'],
  ['energy-blue.webp', 'Blue LED output demonstration'],
  ['energy-red.webp', 'Red LED output demonstration']
],

metrics: [
  ['3', 'LED Outputs'],
  ['Arduino', 'Controller'],
  ['4', 'Hardware Images']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/smart-energy-management-system'
  },
  {
    id: 6,
    title: 'Traffic Light Controller',
    category: 'VLSI',
    status: 'Simulation Verified',
    image: 'traffic-light.jpg',
    screenshots: [
  ['traffic-overview.webp', 'Vivado behavioral simulation overview'],
  ['traffic-yellow.webp', 'Yellow signal active state'],
  ['traffic-transition.webp', 'Green-to-yellow state transition'],
  ['traffic-waveform.webp', 'Complete traffic signal waveform']
],

metrics: [
  ['3', 'FSM States'],
  ['3', 'Signal Outputs'],
  ['4', 'Simulation Images']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/traffic-light-controller-verilog'
  },
  {
    id: 7,
    title: '2.45 GHz Microstrip Patch Antenna for Wi-Fi and IoT',
    category: 'Antenna',
    status: 'Simulation Project',
    image: 'patch-antenna.jpg',
    screenshots: [
  ['patch-geometry.webp', 'Microstrip patch antenna geometry in CST Studio Suite']
],

metrics: [
  ['2.45 GHz', 'Target Frequency'],
  ['CST', 'Simulation Tool'],
  ['Patch', 'Antenna Type']
],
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
    title: 'AI-Based Anemia Detection and Health Recommendation System',
    category: 'AI / ML',
    status: 'Research Prototype',
    image: 'anemia.jpg',
    screenshots: [
  ['anemia-home.webp', 'Web application homepage'],
  ['anemia-nail.webp', 'Nail-bed image analysis'],
  ['anemia-eye.webp', 'Eye conjunctiva image analysis'],
  ['anemia-prediction.webp', 'AI classification output'],
  ['anemia-gradcam.webp', 'Grad-CAM visualization']
],

metrics: [
  ['2', 'Image Types'],
  ['2', 'Output Classes'],
  ['Grad-CAM', 'Explainable AI']
],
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
    title: 'IoT-Based Smart Power Protection System',
    category: 'Embedded',
    status: 'Hackathon Concept',
    image: 'power-protection.jpg',
    screenshots: [
  ['power-circuit.webp', 'ESP32 circuit design and component interfacing'],
  ['power-code.webp', 'Embedded programming and OLED control'],
  ['power-low-voltage.webp', 'Simulated low-voltage detection output']
],

metrics: [
  ['ESP32', 'Controller'],
  ['150 V', 'Simulated Low Voltage'],
  ['3', 'Project Images']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/smart-power-protection'
  },
  {
    id: 10,
    title: 'Smart Two-Wheeler Safety and Blind-Spot Detection',
    category: 'Embedded',
    status: 'Design Concept',
    image: 'bike-safety.jpg',
    screenshots: [
  ['bike-circuit.webp', 'ESP32 circuit and sensor interfacing'],
  ['bike-breadboard.webp', 'Breadboard-based circuit design'],
  ['bike-simulation.webp', 'Wokwi simulation and speed monitoring output']
],

metrics: [
  ['ESP32', 'Controller'],
  ['2', 'LED Indicators'],
  ['3', 'Simulation Images']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/smart-bike-safety-system'
  },
  {
    id: 11,
title: 'AI-Driven FPGA PPA Prediction',
category: 'VLSI',
status: 'Ongoing',
image: 'ppa-prediction.jpg',
results: [
  'LUT prediction: R² = 0.984 using Random Forest',
  'Flip-flop prediction: R² = 0.926 using Random Forest',
  'Power prediction: R² = 0.946 using Random Forest',
  'Critical path delay: R² = 0.832 using Polynomial Ridge',
  'ML predictions compared against Vivado results'
],

screenshots: [
  ['ppa-prediction-results.webp', 'Actual Vivado vs ML predicted PPA metrics']
],

metrics: [
  ['0.984', 'LUT R²'],
  ['0.926', 'FF R²'],
  ['0.946', 'Power R²'],
  ['0.832', 'Delay R²']
],

description:
  'Machine learning-based prediction of Power, Performance and Area (PPA) metrics for FPGA RTL designs.',

objective:
  'Develop an AI-assisted framework to predict FPGA design metrics and reduce design optimization time.',

technologies: [
  'Python',
  'Machine Learning',
  'Verilog HDL',
  'Xilinx Vivado',
  'Pandas',
  'Scikit-learn'
],

features: [
  'RTL design feature extraction',
  'FPGA synthesis data collection',
  'Machine learning-based PPA prediction',
  'Power and timing analysis',
  'FPGA resource utilization prediction',
  'Design optimization support'
],

results: [
  'Project development in progress',
  'Model training and validation pending'
],

screenshots: [],

metrics: [
  ['P', 'Power'],
  ['P', 'Performance'],
  ['A', 'Area']
],

github: 'https://github.com/ragupathysasikumar06-kdr/AI-Driven-FPGA-PPA-Prediction'
  },
  {
    id: 12,
    title: 'Line Follower Robot',
    category: 'Embedded',
    status: 'Hardware Project',
    image: 'robot.jpg',
    screenshots: [
  ['robot-reference.webp', 'Line follower robot reference design'],
  ['robot-wiring.webp', 'Arduino and L298N reference circuit - Make DIY']
],

metrics: [
  ['2', 'IR Sensors'],
  ['4', 'DC Motors'],
  ['L298N', 'Motor Driver']
],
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
    title: 'IoT-Based Railway Crack Detection System',
    category: 'Embedded',
    status: 'Hardware Prototype',
    image: 'railway.jpg',
    screenshots: [
  ['railway-prototype.webp', 'Railway track hardware prototype'],
  ['railway-lcd.webp', 'Hardware setup with LCD status display'],
  ['railway-block-diagram.webp', 'Proposed crack detection system architecture']
],

metrics: [
  ['Arduino', 'Controller'],
  ['GSM', 'Alert Module'],
  ['3', 'Project Images']
],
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
    screenshots: [
  ['placement-profile.webp', 'Student profile dashboard'],
  ['placement-male.webp', 'Male student placement analysis'],
  ['placement-female.webp', 'Female student placement analysis'],
  ['placement-filters.webp', 'Department and company-wise recruitment analysis']
],

metrics: [
  ['100', 'Total Students'],
  ['59', 'Placed Students'],
  ['59%', 'Placement Rate']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/power-bi-placement-analysis'
  },
  {
    id: 15,
    title: 'Amazon Prime Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'amazon.jpg',
    screenshots: [
  ['amazon-prime.webp', 'Amazon Prime content analytics dashboard']
],

metrics: [
  ['9,684', 'Total Titles'],
  ['519', 'Genres'],
  ['5,770', 'Directors']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/power-bi-amazon-prime'
  },
  {
    id: 16,
    title: 'Adventure Works Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'adventure.jpg',
    screenshots: [
  ['adventure-sales.webp', 'Regional sales and profit margin analysis'],
  ['adventure-target.webp', 'Salesperson performance and target analysis']
],

metrics: [
  ['6.10M', 'FY2018 Sales'],
  ['6.20M', 'Sales Target'],
  ['-103.83K', 'Variance']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/power-bi-adventure-works'
  },
  {
    id: 17,
    title: 'IPL Analytics Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'ipl.jpg',
    screenshots: [
  ['ipl-dashboard.webp', 'IPL season-wise performance and points table']
],

metrics: [
  ['73', '2011 Matches'],
  ['639', '2011 Sixes'],
  ['12', '2011 Venues']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/power-bi-ipl-analysis'
  },
  {
    id: 18,
    title: 'HR Analytics Dashboard',
    category: 'Analytics',
    status: 'Dashboard Created',
    image: 'hr.jpg',
    screenshots: [
  ['hr-dashboard.webp', 'Employee demographics and workforce analysis']
],

metrics: [
  ['1K', 'Total Employees'],
  ['485', 'Male Employees'],
  ['515', 'Female Employees']
],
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
    github: 'https://github.com/ragupathysasikumar06-kdr/power-bi-hr-analysis'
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

          {project.metrics && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
              {project.metrics.map(([value, label]) => (
                <div key={label} style={{ flex: '1 1 75px' }}>
                  <strong style={{ color, display: 'block' }}>{value}</strong>
                  <small>{label}</small>
                </div>
              ))}
            </div>
          )}
          {project.screenshots?.length > 0 && (
            <p style={{ fontSize: 13, color }}>{project.screenshots.length} Project Screenshots</p>
          )}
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

function ProjectScreenshots({ project }) {
  const [index, setIndex] = useState(0)
  const screenshots = project.screenshots || []
  if (!screenshots.length) return null
  const [file, caption] = screenshots[index]
  const move = delta => setIndex(i => (i + delta + screenshots.length) % screenshots.length)
  return (
    <div className="project-detail-block">
      <h3><Layers size={21} /> Project Screenshots</h3>
      <a href={asset(file)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${caption}`}>
        <img key={file} src={asset(file)} alt={caption} loading="lazy"
          style={{ width: '100%', maxHeight: 420, objectFit: 'contain', background: '#080e1b', borderRadius: 12 }} />
      </a>
      <p aria-live="polite">{index + 1} / {screenshots.length} — {caption}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
        <button type="button" className="secondary-button" onClick={() => move(-1)}>Previous</button>
        <button type="button" className="secondary-button" onClick={() => move(1)}>Next</button>
        <a className="secondary-button" href={asset(file)} target="_blank" rel="noopener noreferrer">Full Size <ArrowUpRight size={16} /></a>
      </div>
    </div>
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

          <ProjectScreenshots project={project} />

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
