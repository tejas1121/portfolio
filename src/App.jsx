import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sphere, Stars } from '@react-three/drei'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Container,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Globe2,
  Layers3,
  Mail,
  Moon,
  Network,
  Rocket,
  Send,
  Server,
  Shield,
  Sun,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react'
import './App.css'

const skillGroups = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Python', 'C++', 'SQL', 'JavaScript', 'Shell Scripting'],
  },
  {
    title: 'Cloud',
    icon: Cloud,
    skills: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS RDS', 'AWS Lambda', 'AWS API Gateway', 'AWS CloudWatch', 'AWS VPC'],
  },
  {
    title: 'DevOps',
    icon: Workflow,
    skills: ['Git', 'Docker', 'Jenkins', 'Kubernetes', 'Terraform'],
  },
  {
    title: 'Web',
    icon: Globe2,
    skills: ['Flask', 'Flask-SocketIO', 'REST APIs', 'React.js'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    icon: Terminal,
    skills: ['GitHub', 'VS Code'],
  },
]

const projects = [
  {
    title: 'AWS Serverless Image Processing Pipeline',
    summary: 'Event-driven image workflow using S3 uploads, Lambda processing, API Gateway access, IAM boundaries, and CloudWatch visibility.',
    tech: ['AWS Lambda', 'S3', 'API Gateway', 'IAM', 'CloudWatch'],
    nodes: ['S3', 'Lambda', 'API', 'Watch'],
  },
  {
    title: 'Event Announcement Application',
    summary: 'Serverless event announcement flow built with Lambda, API Gateway, S3 hosting/storage, and IAM access control.',
    tech: ['AWS Lambda', 'API Gateway', 'S3', 'IAM'],
    nodes: ['S3', 'API', 'Lambda', 'IAM'],
  },
  {
    title: 'Kubernetes Microservices Deployment',
    summary: 'Containerized microservice deployment practice with Docker images, Kubernetes manifests, and Linux environment setup.',
    tech: ['Docker', 'Kubernetes', 'Linux'],
    nodes: ['Docker', 'Pods', 'Svc', 'Linux'],
  },
  {
    title: 'AWS Infrastructure Provisioning using Terraform',
    summary: 'Infrastructure-as-code setup for AWS networking and compute resources using Terraform, EC2, and VPC concepts.',
    tech: ['Terraform', 'AWS', 'EC2', 'VPC'],
    nodes: ['tf', 'VPC', 'EC2', 'AWS'],
  },
]

const achievements = [
  { value: '9.07/10', label: 'CGPA', detail: 'B.E. Computer Engineering' },
  { value: '200+', label: 'LeetCode Problems', detail: 'DSA practice milestone' },
  { value: '1st', label: 'Codexpedition', detail: 'DSA Competition' },
  { value: 'Top 15', label: 'Pune Agri Hackathon', detail: 'Finalist' },
  { value: 'Finalist', label: 'IIIT Pune Hackathon', detail: 'Hackathon achievement' },
]

const learningJourney = ['AWS Learning', 'Docker', 'Jenkins', 'Terraform', 'Kubernetes', 'Cloud Projects']

const quizQuestions = [
  {
    question: 'Which AWS service is commonly used to run code without managing servers?',
    options: ['AWS Lambda', 'AWS IAM', 'AWS VPC'],
    answer: 'AWS Lambda',
  },
  {
    question: 'Which tool provisions infrastructure from declarative configuration files?',
    options: ['Terraform', 'Docker', 'Git'],
    answer: 'Terraform',
  },
  {
    question: 'What does Kubernetes primarily help orchestrate?',
    options: ['Containers', 'SQL queries', 'IAM policies'],
    answer: 'Containers',
  },
  {
    question: 'Which AWS service stores objects such as files and images?',
    options: ['AWS S3', 'AWS RDS', 'AWS EC2'],
    answer: 'AWS S3',
  },
  {
    question: 'Which tool is commonly used as a CI/CD automation server?',
    options: ['Jenkins', 'MongoDB', 'CloudWatch'],
    answer: 'Jenkins',
  },
]

const socialLinks = {
  github: 'https://github.com/tejas1121',
  linkedin: 'https://www.linkedin.com/in/tejas-burkul-6302042b5/',
  email: 'mailto:tejasburkul967@gmail.com',
}

const typingPhrases = ['Cloud & DevOps Engineer', 'Computer Engineering Student', 'AWS-focused Builder']

function RigScene() {
  const group = useRef(null)

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.08
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.35) * 0.08
    }
  })

  return (
    <>
      <Stars radius={80} depth={45} count={1800} factor={4} saturation={0} fade speed={0.45} />
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={1.5} color="#ff9900" />
      <pointLight position={[-4, -2, -3]} intensity={1.2} color="#38bdf8" />
      <group ref={group}>
        <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
          <Sphere args={[1.35, 48, 48]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#0d1b2a" roughness={0.28} metalness={0.72} emissive="#0ea5e9" emissiveIntensity={0.08} wireframe />
          </Sphere>
        </Float>
        {[
          [-2.2, 1.1, 0.2, '#ff9900'],
          [2.15, -0.9, 0.6, '#38bdf8'],
          [0.45, 2.0, -0.6, '#f8fafc'],
          [-0.85, -1.9, 0.8, '#22c55e'],
        ].map(([x, y, z, color]) => (
          <Float key={`${x}-${y}`} speed={1.8} floatIntensity={0.8}>
            <mesh position={[x, y, z]}>
              <boxGeometry args={[0.38, 0.38, 0.38]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.24} metalness={0.5} roughness={0.18} />
            </mesh>
          </Float>
        ))}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
    </>
  )
}

function PuneGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 42 }} aria-label="Interactive globe highlighting Pune">
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 3, 4]} intensity={1.4} color="#ff9900" />
        <Float speed={1.3} floatIntensity={0.6}>
          <Sphere args={[1.45, 64, 64]}>
            <meshStandardMaterial color="#07111f" metalness={0.45} roughness={0.22} emissive="#0ea5e9" emissiveIntensity={0.08} wireframe />
          </Sphere>
          <mesh position={[0.56, 0.15, 1.34]}>
            <sphereGeometry args={[0.07, 24, 24]} />
            <meshStandardMaterial color="#ff9900" emissive="#ff9900" emissiveIntensity={0.9} />
          </mesh>
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
      </Suspense>
    </Canvas>
  )
}

function MagneticCard({ children, className = '' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-80, 80], [8, -8]), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useTransform(x, [-80, 80], [-8, 8]), { stiffness: 150, damping: 18 })

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        x.set(event.clientX - rect.left - rect.width / 2)
        y.set(event.clientY - rect.top - rect.height / 2)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

function TypingText() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')

  useEffect(() => {
    const phrase = typingPhrases[index % typingPhrases.length]
    let cursor = 0
    const type = setInterval(() => {
      cursor += 1
      setText(phrase.slice(0, cursor))
      if (cursor === phrase.length) {
        clearInterval(type)
        setTimeout(() => setIndex((current) => current + 1), 1300)
      }
    }, 55)
    return () => clearInterval(type)
  }, [index])

  return <span className="typing">{text}<span aria-hidden="true">|</span></span>
}

function Hero() {
  const floating = [
    { label: 'AWS', icon: Cloud, className: 'aws' },
    { label: 'Docker', icon: Container, className: 'docker' },
    { label: 'Kubernetes', icon: Network, className: 'kubernetes' },
    { label: 'Terraform', icon: Layers3, className: 'terraform' },
  ]

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><Zap size={16} /> Pune, Maharashtra, India</div>
          <h1>Tejas Rajkumar Burkul</h1>
          <p className="role"><TypingText /></p>
          <p className="hero-copy">
            Computer Engineering student building hands-on cloud and DevOps projects across AWS, containers, CI/CD, infrastructure as code, and web APIs.
          </p>
          <div className="hero-facts" aria-label="Profile facts">
            <span>B.E. Computer Engineering</span>
            <span>CGPA 9.07/10</span>
            <span>Cloud & DevOps Engineer</span>
          </div>
          <div className="cta-row">
            <a className="btn primary" href="#projects"><Rocket size={18} /> View Projects</a>
            <a className="btn" href="/Tejas_Burkul_Resume.pdf" download><Download size={18} /> Download Resume</a>
            <a className="btn ghost" href="#contact"><Mail size={18} /> Contact Me</a>
          </div>
        </motion.div>

        <div className="hero-orbit" aria-label="Interactive cloud engineering visual">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Suspense fallback={null}>
              <RigScene />
            </Suspense>
          </Canvas>
          {floating.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                className={`floating-badge ${item.className}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                transition={{ delay: 0.5 + idx * 0.12, y: { repeat: Infinity, duration: 3.2 + idx * 0.25 } }}
              >
                <Icon size={18} /> {item.label}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SkillsDashboard() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <span className="eyebrow"><BrainCircuit size={16} /> Skills Dashboard</span>
        <h2>Cloud systems, automation, and application tooling</h2>
      </div>
      <div className="skills-layout">
        <div className="skill-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.article
                className="skill-card glass"
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="card-title"><Icon size={20} /> <h3>{group.title}</h3></div>
                <div className="chips">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
                <div className="rings" aria-label={`${group.title} visual skill coverage`}>
                  {group.skills.slice(0, 4).map((skill, idx) => (
                    <span key={skill} style={{ '--ring': `${idx * 22}deg` }} aria-hidden="true" />
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
        <div className="architecture glass">
          <h3>Cloud Architecture Visual</h3>
          <div className="arch-canvas">
            {['Client', 'API Gateway', 'Lambda', 'S3', 'RDS', 'CloudWatch'].map((node, index) => (
              <motion.div
                className={`arch-node n-${index}`}
                key={node}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 + index * 0.22 }}
              >
                {node}
              </motion.div>
            ))}
            <svg viewBox="0 0 560 300" role="img" aria-label="Animated cloud architecture connections">
              <path d="M80 150 C150 45 250 80 305 135 C360 190 430 90 500 145" />
              <path d="M280 150 C250 225 150 230 100 218" />
              <path d="M320 160 C370 235 455 225 500 210" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectDiagram({ nodes }) {
  return (
    <div className="project-diagram" aria-label="Architecture diagram preview">
      {nodes.map((node, index) => (
        <span className={`diagram-node node-${index}`} key={node}>{node}</span>
      ))}
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <path d="M50 75 H135 M185 75 H270 M160 45 V108" />
      </svg>
    </div>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <span className="eyebrow"><Server size={16} /> Projects Showcase</span>
        <h2>Practical cloud and DevOps builds</h2>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <MagneticCard className="project-card glass" key={project.title}>
            <div className="project-index">0{index + 1}</div>
            <ProjectDiagram nodes={project.nodes} />
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="chips">
              {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <a className="icon-link" href={socialLinks.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={16} />
            </a>
          </MagneticCard>
        ))}
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="section-heading">
        <span className="eyebrow"><Shield size={16} /> Achievements</span>
        <h2>Academic consistency and competitive milestones</h2>
      </div>
      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <motion.article
            className="achievement-card glass"
            key={item.label}
            initial={{ opacity: 0, x: index % 2 ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <strong>{item.value}</strong>
            <h3>{item.label}</h3>
            <p>{item.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function CloudLab() {
  const [architecture, setArchitecture] = useState({})
  const [pipeline, setPipeline] = useState(['Docker', 'Git', 'Kubernetes', 'Jenkins'])
  const [matches, setMatches] = useState({})
  const [quiz, setQuiz] = useState({ index: 0, score: 0, chosen: '' })
  const components = ['EC2', 'S3', 'Lambda', 'RDS']
  const targets = ['Compute', 'Object Storage', 'Serverless Function', 'Relational Database']
  const matchPairs = {
    aws_instance: 'EC2',
    aws_s3_bucket: 'S3',
    aws_vpc: 'VPC',
    aws_lambda_function: 'Lambda',
  }

  const swapPipeline = (from, to) => {
    const next = [...pipeline]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    setPipeline(next)
  }

  const pipelineSolved = pipeline.join('>') === 'Git>Jenkins>Docker>Kubernetes'
  const architectureSolved = components.every((component) => architecture[component])
  const terraformSolved = Object.entries(matchPairs).every(([block, resource]) => matches[block] === resource)

  return (
    <section className="section" id="lab">
      <div className="section-heading">
        <span className="eyebrow"><Rocket size={16} /> Interactive Cloud Lab</span>
        <h2>Hands-on mini challenges</h2>
      </div>
      <div className="lab-grid">
        <article className="lab-card glass">
          <h3>Build the AWS Architecture</h3>
          <div className="draggable-row">
            {components.map((component) => (
              <button key={component} draggable onDragStart={(event) => event.dataTransfer.setData('component', component)}>
                {component}
              </button>
            ))}
          </div>
          <div className="drop-grid">
            {targets.map((target) => (
              <div
                className="drop-zone"
                key={target}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  const component = event.dataTransfer.getData('component')
                  const expected = components[targets.indexOf(target)]
                  if (component === expected) setArchitecture((current) => ({ ...current, [component]: target }))
                }}
              >
                <span>{target}</span>
                <strong>{Object.entries(architecture).find(([, value]) => value === target)?.[0] || 'Drop here'}</strong>
              </div>
            ))}
          </div>
          <Result solved={architectureSolved} label="Architecture aligned" />
        </article>

        <article className="lab-card glass">
          <h3>CI/CD Pipeline Challenge</h3>
          <div className="pipeline">
            {pipeline.map((step, index) => (
              <button key={step} onClick={() => swapPipeline(index, Math.max(0, index - 1))}>
                {step}<ChevronRight size={16} />
              </button>
            ))}
          </div>
          <p className="hint">Tap a stage to move it left until the deployment flow is correct.</p>
          <Result solved={pipelineSolved} label="Flow arranged" />
        </article>

        <article className="lab-card glass">
          <h3>Terraform Resource Match</h3>
          <div className="match-list">
            {Object.keys(matchPairs).map((block) => (
              <label key={block}>
                <span>{block}</span>
                <select value={matches[block] || ''} onChange={(event) => setMatches((current) => ({ ...current, [block]: event.target.value }))}>
                  <option value="">Select resource</option>
                  {['EC2', 'S3', 'VPC', 'Lambda'].map((resource) => <option key={resource}>{resource}</option>)}
                </select>
              </label>
            ))}
          </div>
          <Result solved={terraformSolved} label="Resources matched" />
        </article>

        <article className="lab-card glass">
          <h3>Cloud Quiz</h3>
          <p className="quiz-question">{quizQuestions[quiz.index].question}</p>
          <div className="quiz-options">
            {quizQuestions[quiz.index].options.map((option) => (
              <button
                key={option}
                className={quiz.chosen === option ? 'selected' : ''}
                onClick={() => {
                  const isCorrect = option === quizQuestions[quiz.index].answer
                  setQuiz((current) => ({
                    index: current.index === quizQuestions.length - 1 ? 0 : current.index + 1,
                    score: isCorrect ? current.score + 1 : current.score,
                    chosen: option,
                  }))
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="hint">Score: {quiz.score} / {quizQuestions.length}</p>
        </article>
      </div>
    </section>
  )
}

function Result({ solved, label }) {
  return <p className={`result ${solved ? 'ok' : ''}`}>{solved && <Check size={16} />} {solved ? label : 'In progress'}</p>
}

function GithubStats() {
  const [state, setState] = useState({ loading: true, repos: [], user: null, languages: {}, error: '' })

  useEffect(() => {
    let active = true
    async function loadGithub() {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch('https://api.github.com/users/tejas1121'),
          fetch('https://api.github.com/users/tejas1121/repos?sort=updated&per_page=8'),
        ])
        if (!userResponse.ok || !repoResponse.ok) throw new Error('GitHub API unavailable')
        const user = await userResponse.json()
        const repos = await repoResponse.json()
        const languageEntries = await Promise.all(
          repos.slice(0, 6).map(async (repo) => {
            const response = await fetch(repo.languages_url)
            return response.ok ? response.json() : {}
          }),
        )
        const languages = languageEntries.reduce((acc, item) => {
          Object.entries(item).forEach(([language, bytes]) => {
            acc[language] = (acc[language] || 0) + bytes
          })
          return acc
        }, {})
        if (active) setState({ loading: false, repos, user, languages, error: '' })
      } catch (error) {
        if (active) setState((current) => ({ ...current, loading: false, error: error.message }))
      }
    }
    loadGithub()
    return () => { active = false }
  }, [])

  const languageTotal = Object.values(state.languages).reduce((sum, value) => sum + value, 0)

  return (
    <section className="section" id="github">
      <div className="section-heading">
        <span className="eyebrow"><GitBranch size={16} /> GitHub Integration</span>
        <h2>Live public repository snapshot</h2>
      </div>
      <div className="github-panel glass">
        {state.loading && <p>Fetching GitHub repositories...</p>}
        {state.error && <p>GitHub data could not be loaded right now. Visit the profile directly below.</p>}
        {state.user && (
          <>
            <div className="github-summary">
              <div>
                <strong>{state.user.public_repos}</strong>
                <span>Public repos</span>
              </div>
              <div>
                <strong>{state.repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)}</strong>
                <span>Stars on shown repos</span>
              </div>
              <div>
                <strong>{state.repos.reduce((sum, repo) => sum + repo.forks_count, 0)}</strong>
                <span>Forks on shown repos</span>
              </div>
            </div>
            <div className="language-chart">
              {Object.entries(state.languages).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([language, bytes]) => (
                <div key={language}>
                  <span>{language}</span>
                  <strong style={{ width: `${Math.max(8, (bytes / languageTotal) * 100)}%` }} />
                </div>
              ))}
            </div>
            <div className="repo-grid">
              {state.repos.map((repo) => (
                <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
                  <strong>{repo.name}</strong>
                  <p>{repo.description || 'Public GitHub repository'}</p>
                  <span>{repo.language || 'Code'} <ExternalLink size={14} /></span>
                </a>
              ))}
            </div>
          </>
        )}
        <a className="icon-link" href={socialLinks.github} target="_blank" rel="noreferrer">Open GitHub Profile <ArrowUpRight size={16} /></a>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section className="section" id="journey">
      <div className="section-heading">
        <span className="eyebrow"><Workflow size={16} /> Learning Journey</span>
        <h2>Experience timeline without fake work history</h2>
      </div>
      <div className="timeline">
        {learningJourney.map((item, index) => (
          <motion.div
            className="timeline-item glass"
            key={item}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <span>0{index + 1}</span>
            <h3>{item}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <span className="eyebrow"><Send size={16} /> Contact</span>
        <h2>Let’s connect from Pune to the cloud</h2>
      </div>
      <div className="contact-grid">
        <form className="contact-form glass" action={`mailto:${socialLinks.email.replace('mailto:', '')}`} method="post" encType="text/plain">
          <label>Name<input name="name" required placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Message<textarea name="message" rows="5" required placeholder="Tell me about the opportunity or project" /></label>
          <button className="btn primary" type="submit"><Send size={18} /> Send Message</button>
        </form>
        <div className="contact-side glass">
          <div className="globe-wrap"><PuneGlobe /></div>
          <div className="social-list">
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Network size={18} /> LinkedIn</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer"><GitBranch size={18} /> GitHub</a>
            <a href={socialLinks.email}><Mail size={18} /> tejasburkul967@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState('dark')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 950)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && (
        <motion.div className="loader" exit={{ opacity: 0 }}>
          <Cloud size={34} />
          <span>Initializing cloud portfolio</span>
        </motion.div>
      )}
      <div className="site-shell">
        <nav className="top-nav glass" aria-label="Primary navigation">
          <a className="brand" href="#home">TB<span>.</span></a>
          <div className="nav-links">
            {['skills', 'projects', 'lab', 'github', 'contact'].map((item) => <a key={item} href={`#${item}`}>{item}</a>)}
          </div>
          <button className="theme-toggle" aria-label="Toggle dark and light mode" onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
        <Hero />
        <SkillsDashboard />
        <Projects />
        <Achievements />
        <CloudLab />
        <GithubStats />
        <Timeline />
        <Contact />
      </div>
    </>
  )
}

export default App
