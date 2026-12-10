import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Mail, Copy, Check, Code2, Briefcase, MapPin, FileText, Download, Eye, Send, Cpu, ArrowUp, ArrowUpRight } from 'lucide-react'
import './Contact.css'

// Update these settings when preparing the final public portfolio.
const EMAIL = 'ragupathysasikumar06@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/ragupathy-s-39b7b5341'
const GITHUB = 'https://github.com/ragupathysasikumar06-kdr'
const RESUME_READY = false // Set true after adding public/resume.pdf.
const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`

export default function Contact() {
  const reduced = useReducedMotion()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState(false)
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 500)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const change = e => setForm(old => ({ ...old, [e.target.name]: e.target.value }))
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      setNotice('Copy unavailable. Select the email address and copy it manually.')
    }
  }
  function submit(e) {
    e.preventDefault()
    if (Object.values(form).some(v => !v.trim())) {
      setNotice('Please complete every field.')
      return
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setNotice('Your email app should open. Review the draft and press Send there. No message has been sent by this website.')
  }
  const reveal = { initial: reduced ? false : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: reduced ? 0 : 0.5 } }
  return (
    <>
      <section id="contact" className="nv-contact">
        <div className="nv-contact-inner">
          <motion.header className="nv-contact-heading" {...reveal}>
            <p className="nv-contact-kicker">06 / LET'S CONNECT</p>
            <h2>Let's Build the <span>Future Together.</span></h2>
            <p>Open to engineering opportunities, collaborations and innovative projects.</p>
            <div className="nv-contact-status"><span /> Available for engineering opportunities</div>
          </motion.header>
          <div className="nv-contact-grid">
            <motion.div className="nv-contact-card" {...reveal}>
              <h3>Connect With Me</h3>
              <div className="nv-contact-row"><Mail /><div><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div><button type="button" className="nv-contact-icon" onClick={copyEmail} aria-label="Copy email">{copied ? <Check /> : <Copy />}</button></div>
              {copied && <small role="status">Email copied.</small>}
              <a className="nv-contact-row" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Briefcase /><div><strong>LinkedIn</strong><span>Professional network</span></div><ArrowUpRight /></a>
              {GITHUB ? <a className="nv-contact-row" href={GITHUB} target="_blank" rel="noopener noreferrer"><Code2 /><div><strong>GitHub</strong><span>Engineering repositories</span></div><ArrowUpRight /></a> : <div className="nv-contact-row"><Code2 /><div><strong>GitHub</strong><span>Profile link coming soon</span></div></div>}
              <div className="nv-contact-row"><MapPin /><div><strong>Location</strong><span>Trichy, Tamil Nadu, India</span></div></div>
              <div className="nv-resume"><FileText size={30} /><h3>Professional Resume</h3><p>Ragupathy S · PDF</p>
                {RESUME_READY ? <div className="nv-resume-actions"><a className="nv-contact-btn" href={RESUME_URL} target="_blank" rel="noopener noreferrer"><Eye size={18}/> Preview</a><a className="nv-contact-btn" href={RESUME_URL} download="Ragupathy_S_Resume.pdf"><Download size={18}/> Download</a></div> : <button className="nv-contact-btn" disabled><Download size={18}/> Resume coming soon</button>}
              </div>
            </motion.div>
            <motion.form className="nv-contact-card nv-contact-form" onSubmit={submit} {...reveal}>
              <h3>Send a Message</h3>
              <label htmlFor="nv-name">Your Name</label><input id="nv-name" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={change} placeholder="Enter your name" />
              <label htmlFor="nv-email">Email Address</label><input id="nv-email" name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={change} placeholder="Enter your email" />
              <label htmlFor="nv-subject">Subject</label><input id="nv-subject" name="subject" required maxLength={150} value={form.subject} onChange={change} placeholder="Project collaboration" />
              <label htmlFor="nv-message">Your Message</label><textarea id="nv-message" name="message" required maxLength={1500} rows={6} value={form.message} onChange={change} placeholder="Write your message..." />
              <button className="nv-contact-btn nv-send" type="submit">Open Email Draft <Send size={18}/></button>
              <small>Uses your email application. No automatic delivery.</small>
              {notice && <p className="nv-notice" role="status">{notice}</p>}
            </motion.form>
          </div>
        </div>
      </section>
      <motion.footer className="nv-footer" {...reveal}>
        <a className="nv-footer-logo" href="#home"><Cpu size={30}/> NEURALVERSE</a>
        <p>The Future of Engineering</p>
        <div className="nv-footer-links">{['Home','About','Skills','Projects','Experience','Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div>
        <div className="nv-footer-links"><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail /></a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Briefcase /></a>{GITHUB && <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 /></a>}</div>
        <p>© {new Date().getFullYear()} Ragupathy S · Designed & Developed with Passion</p>
      </motion.footer>
      {showTop && <button type="button" className="nv-back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })}><ArrowUp /></button>}
    </>
  )
}
