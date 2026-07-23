import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiGithub } from 'react-icons/fi'

const details = {
  'orbital-finance': ['Orbital Finance', 'A calmer command center for teams moving money across borders.', 'Product system', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90'],
  'northstar-health': ['Northstar Health', 'Making preventative care feel personal, clear, and beautifully human.', 'Care platform', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1800&q=90'],
  'arc-atelier': ['Arc Atelier', 'An editorial workspace for independent makers and small studios.', 'Creative tooling', 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1800&q=90'],
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = details[slug] || details['orbital-finance']
  return <main className="project-detail section-wrap"><Link className="back-link" to="/"><FiArrowLeft /> Back to selected work</Link><p className="eyebrow">{project[2]} · Case study</p><h1>{project[0]}</h1><p className="detail-intro">{project[1]}</p><img className="detail-image" src={project[3]} alt={`${project[0]} product interface`} /><div className="detail-copy"><p>This project started with a simple question: how might a complex workflow feel more human? Together with a small, focused team, we shaped a system that gives people context when they need it and space when they do not.</p><div className="detail-meta"><span>Role<br /><strong>Product design · Engineering</strong></span><span>Stack<br /><strong>React · Node · MongoDB</strong></span><span>Year<br /><strong>2024</strong></span></div></div><div className="detail-actions"><a className="button" href="https://github.com" target="_blank" rel="noreferrer">View prototype <FiArrowUpRight /></a><a className="text-link" href="https://github.com" target="_blank" rel="noreferrer"><FiGithub /> GitHub repository</a></div></main>
}
