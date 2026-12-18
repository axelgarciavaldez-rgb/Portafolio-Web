import Image from 'next/image'
import { Content } from 'v0-cms/react'
import type { cms } from '@/lib/cms'

type Profile = NonNullable<Awaited<ReturnType<typeof cms.getEntry<'profile'>>>>['data']
type Project = Awaited<ReturnType<typeof cms.getEntries<'projects'>>>[number]
type Skill = Awaited<ReturnType<typeof cms.getEntries<'skills'>>>[number]

type PortfolioSiteProps = {
  profile: Profile
  projects: Project[]
  skills: Skill[]
}

export function PortfolioSite({ profile, projects, skills }: PortfolioSiteProps) {
  return (
    <main>
      <nav className="site-nav" aria-label="Navegación principal">
        <a className="wordmark" href="#inicio" aria-label={`${profile.name}, inicio`}>
          <span className="wordmark-mark">{profile.initials}</span>
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          <a href="#perfil">Perfil</a>
          <a href="#trabajo">Trabajo</a>
          <a href="#contacto">Contacto</a>
        </div>
        <a className="nav-contact" href={`mailto:${profile.email}`}>Hablemos <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" />{profile.availability}</p>
          <p className="hero-kicker">PORTAFOLIO PERSONAL <span>·</span> {profile.location}</p>
          <h1 id="hero-title">Ideas claras.<br /><span>Trabajo que</span><br />deja huella.</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#trabajo">Explorar proyectos <span aria-hidden="true">↘</span></a>
            {profile.resume ? <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">Ver currículum <span aria-hidden="true">↗</span></a> : <a className="button button-secondary" href={`mailto:${profile.email}`}>Escríbeme <span aria-hidden="true">↗</span></a>}
          </div>
        </div>

        <div className="hero-visual">
          <Image
            src="/creative-workspace.png"
            alt="Retrato de perfil de un hombre con traje negro y gafas, de espaldas ante una pared clara"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 48vw"
            className="hero-image"
          />
          <div className="visual-shade" />
          <div className="visual-label"><span>ESTUDIO PERSONAL</span><span>01 — 03</span></div>
          <div className="visual-caption"><span className="caption-rule" /><p>Curiosidad en el proceso.<br /><strong>Intención en cada detalle.</strong></p></div>
          <span className="image-index" aria-hidden="true">01</span>
        </div>
        <a className="scroll-cue" href="#perfil"><span>DESLIZA PARA CONOCERME</span><span aria-hidden="true">↓</span></a>
      </section>

      <section className="profile-section section-shell" id="perfil" aria-labelledby="profile-title">
        <div className="section-heading">
          <p className="section-label">01 / PERFIL</p>
          <h2 id="profile-title">Una forma de trabajar<br /><span>que suma al equipo.</span></h2>
        </div>
        <div className="profile-copy">
          <p className="profile-name">{profile.name}</p>
          <p className="profile-role">{profile.role}</p>
          <p className="profile-summary">{profile.summary}</p>
          <div className="profile-meta"><span>{profile.location}</span><span className="meta-divider" /><span>{profile.availability}</span></div>
        </div>
      </section>

      <section className="work-section section-shell" id="trabajo" aria-labelledby="work-title">
        <div className="work-heading">
          <div>
            <p className="section-label">02 / SELECCIÓN</p>
            <h2 id="work-title">Trabajo con<br /><span>intención.</span></h2>
          </div>
          <p className="work-intro">Cada proyecto cuenta algo sobre cómo pienso, colaboro y convierto ideas en resultados.</p>
        </div>
        {projects.length > 0 ? (
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-card" key={project.slug}>
                <div className="project-topline"><span>{String(index + 1).padStart(2, '0')} / {project.data.category}</span><span>{project.data.date}</span></div>
                <div className="project-body">
                  <div><h3>{project.data.title}</h3><p className="project-description">{project.data.description}</p></div>
                  {project.body && <Content markdown={project.body} className="project-detail" />}
                </div>
                <div className="project-bottomline">
                  <div className="tag-list">{project.data.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
                  {project.data.link && <a className="project-link" href={project.data.link} target="_blank" rel="noreferrer" aria-label={`Ver ${project.data.title}`}>Ver proyecto <span aria-hidden="true">↗</span></a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-note">Tus proyectos aparecerán aquí cuando publiques tus primeros casos.</p>
        )}
      </section>

      <section className="skills-section section-shell" aria-labelledby="skills-title">
        <div className="skills-heading">
          <p className="section-label">03 / HERRAMIENTAS</p>
          <h2 id="skills-title">Lo que aporto<br /><span>al trabajo.</span></h2>
        </div>
        {skills.length > 0 ? (
          <div className="skills-content">
            {skills.map((skill) => <span className="skill-pill" key={skill.slug}>{skill.data.name}<small>{skill.data.group}</small></span>)}
          </div>
        ) : (
          <p className="empty-note">Añade tus habilidades desde el editor de contenido.</p>
        )}
      </section>

      <section className="contact-section" id="contacto" aria-labelledby="contact-title">
        <div className="contact-inner">
          <p className="section-label">04 / SIGUIENTE PASO</p>
          <h2 id="contact-title">¿Hacemos algo<br /><span>que valga la pena?</span></h2>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          <div className="contact-foot"><span>{profile.location}</span>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}</div>
        </div>
      </section>

      <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#inicio">Volver arriba ↑</a><span>Hecho con intención.</span></footer>
    </main>
  )
}
