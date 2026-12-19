import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, projectFilters } from '../data'
import Icon from './Icon'
import TiltCard from './TiltCard'

const toneClass = {
  green: 'badge-green',
  blue: 'badge-blue',
  purple: 'badge-purple',
  red: 'badge-red',
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [modalImgIdx, setModalImgIdx] = useState(0)

  const featuredProjects = projects.filter((p) => p.featured)
  const [spotlightIdx, setSpotlightIdx] = useState(0)
  const [spotlightImgIdx, setSpotlightImgIdx] = useState(0)

  const activeSpotlight = featuredProjects[spotlightIdx] || featuredProjects[0]
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  const openModal = (proj, startImgIdx = 0) => {
    setSelected(proj)
    setModalImgIdx(startImgIdx)
  }

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const handleSpotlightChange = (idx) => {
    setSpotlightIdx(idx)
    setSpotlightImgIdx(0)
  }

  const spotlightGallery = activeSpotlight?.gallery || (activeSpotlight?.image ? [{ src: activeSpotlight.image, label: 'Preview' }] : [])
  const currentSpotlightImg = spotlightGallery[spotlightImgIdx] || spotlightGallery[0]

  const modalGallery = selected?.gallery || (selected?.image ? [{ src: selected.image, label: 'Preview' }] : [])
  const currentModalImg = modalGallery[modalImgIdx] || modalGallery[0]

  return (
    <section id="projects" className="section projects-section">
      {/* Decorative crimson silk ribbon */}
      <img
        src="/images/silk-2.png"
        alt=""
        aria-hidden="true"
        className="section-silk silk-projects"
        loading="lazy"
      />

      <div className="container">
        {/* Clean Editorial Header */}
        <motion.div
          className="section-head projects-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <div>
            <div className="section-label">
              <span className="num">03.</span>
              <span>Featured Projects</span>
            </div>
            <h2 className="title">
              Shipped Products &amp; <br />
              <em>Digital Craft.</em>
            </h2>
          </div>

          <div className="projects-head-right">
            <p className="lead">
              Real web applications used by classmates, tested with automated suites, and built to solve everyday problems — alongside my content channels.
            </p>
            <a
              href="https://github.com/Arjuna24uf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-red btn-sm"
            >
              <span>View All on GitHub</span>
              <Icon name="arrow" size={16} />
            </a>
          </div>
        </motion.div>

        {/* Flagship Case-Study Spotlight Switcher (UniTrack / SERVISIN / SALDOIN) */}
        {activeSpotlight && (
          <motion.div
            className="featured-spotlight glass"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
          >
            {/* Top Flagship Switcher Bar */}
            <div className="spotlight-tabs" role="tablist" aria-label="Flagship projects">
              {featuredProjects.map((fp, i) => (
                <button
                  key={fp.id}
                  type="button"
                  role="tab"
                  aria-selected={spotlightIdx === i}
                  className={`spotlight-tab ${spotlightIdx === i ? 'is-active' : ''}`}
                  onClick={() => handleSpotlightChange(i)}
                >
                  <span className="spotlight-tab-num">0{i + 1}</span>
                  <span className="spotlight-tab-name">{fp.title}</span>
                  <span className="spotlight-tab-badge">{fp.badge}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpotlight.id}
                className="spotlight-body"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div className="spotlight-copy">
                  <div className="spotlight-eyebrow">
                    <span className="chip">
                      <span className="dot" />
                      {activeSpotlight.spotlightTag || 'Flagship Case Study'}
                    </span>
                    <span className={`status-badge ${toneClass[activeSpotlight.badgeTone] || 'badge-red'}`}>
                      <span className="status-dot" />
                      {activeSpotlight.badge}
                    </span>
                  </div>

                  <h3 className="spotlight-title">
                    {activeSpotlight.title} — <span>{activeSpotlight.subtitle}</span>
                  </h3>
                  <p className="spotlight-desc">{activeSpotlight.description}</p>

                  <ul className="spotlight-features">
                    {activeSpotlight.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tags spotlight-tags">
                    {activeSpotlight.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="spotlight-actions">
                    {activeSpotlight.demo && (
                      <a
                        href={activeSpotlight.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span>Try Live App</span>
                        <Icon name="external" size={15} />
                      </a>
                    )}
                    {activeSpotlight.repo && (
                      <a
                        href={activeSpotlight.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <Icon name="github" size={15} />
                        <span>Source Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => openModal(activeSpotlight, spotlightImgIdx)}
                    >
                      <span>Full Preview</span>
                    </button>
                  </div>
                </div>

                <div className="spotlight-media">
                  <div
                    className="spotlight-preview"
                    onClick={() => openModal(activeSpotlight, spotlightImgIdx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') openModal(activeSpotlight, spotlightImgIdx)
                    }}
                  >
                    {currentSpotlightImg && (
                      <img src={currentSpotlightImg.src} alt={`${activeSpotlight.title} — ${currentSpotlightImg.label}`} loading="lazy" />
                    )}
                    <div className="project-thumb-overlay">
                      <span>Click to Expand Preview</span>
                    </div>
                  </div>

                  {spotlightGallery.length > 1 && (
                    <div className="gallery-switcher" aria-label="Switch project screen">
                      {spotlightGallery.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          className={`gallery-pill ${spotlightImgIdx === i ? 'is-active' : ''}`}
                          onClick={() => setSpotlightImgIdx(i)}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {/* Filter Bar for Complete Project Archive */}
        <div className="projects-filter-bar">
          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {projectFilters.map((cat) => {
              const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  <span>{cat}</span>
                  <span className="filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Full 3-Column Responsive Grid */}
        <div className="projects-grid-full">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj, idx) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              >
                <TiltCard
                  className={`project-card glass ${proj.featured ? 'is-featured' : ''}`}
                  maxTilt={6}
                >
                  <div
                    className="project-thumb"
                    onClick={() => openModal(proj, 0)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') openModal(proj, 0)
                    }}
                  >
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} loading="lazy" />
                    ) : (
                      <div className={`project-visual visual-${proj.visual}`}>
                        <div className="project-visual-icon">
                          <Icon name={proj.visual} size={42} />
                        </div>
                        <span className="project-visual-tag">{proj.badge}</span>
                      </div>
                    )}
                    {proj.gallery && proj.gallery.length > 1 && (
                      <span className="thumb-gallery-badge">{proj.gallery.length} screens</span>
                    )}
                    <div className="project-thumb-overlay">
                      <span>Inspect Project</span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div className="project-head-row">
                      <div>
                        <h3 className="project-title">{proj.title}</h3>
                        <p className="project-subtitle">{proj.subtitle}</p>
                      </div>
                      {proj.featured && (
                        <span className="featured-star" title="Flagship Project">
                          ★
                        </span>
                      )}
                    </div>

                    {proj.impact && <div className="project-impact">{proj.impact}</div>}

                    <p className="project-desc">{proj.description}</p>

                    <div className="project-tags">
                      {proj.tech.slice(0, 4).map((t) => (
                        <span key={t} className="tech-tag">
                          {t}
                        </span>
                      ))}
                      {proj.tech.length > 4 && (
                        <span className="tech-tag tech-tag-more">+{proj.tech.length - 4}</span>
                      )}
                    </div>

                    <div className="project-footer">
                      <span className={`status-badge ${toneClass[proj.badgeTone] || 'badge-red'}`}>
                        <span className="status-dot" />
                        {proj.badge}
                      </span>

                      <div className="project-links">
                        {proj.repo && (
                          <a
                            href={proj.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="project-icon-btn"
                            aria-label={`${proj.title} GitHub repository`}
                            title="Source Code on GitHub"
                          >
                            <Icon name="github" size={16} />
                          </a>
                        )}
                        {proj.demo && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="project-icon-btn project-demo-btn"
                            aria-label={`Open ${proj.title} live demo`}
                            title="Open Live Link"
                          >
                            <Icon name="external" size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview with Multi-Screenshot Gallery */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="project-modal glass"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
              >
                <Icon name="close" size={20} />
              </button>

              {currentModalImg && (
                <div className="modal-media-wrap">
                  <div className="modal-image">
                    <img src={currentModalImg.src} alt={`${selected.title} — ${currentModalImg.label}`} />
                  </div>
                  {modalGallery.length > 1 && (
                    <div className="gallery-switcher">
                      {modalGallery.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          className={`gallery-pill ${modalImgIdx === i ? 'is-active' : ''}`}
                          onClick={() => setModalImgIdx(i)}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="modal-body">
                <span className={`status-badge ${toneClass[selected.badgeTone] || 'badge-red'}`}>
                  <span className="status-dot" />
                  {selected.badge}
                </span>
                <h3 className="modal-title">{selected.title}</h3>
                <p className="modal-sub">{selected.subtitle}</p>
                <p className="modal-desc">{selected.description}</p>

                {selected.features && (
                  <ul className="spotlight-features">
                    {selected.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-tags">
                  {selected.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="modal-actions">
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Open Live Link</span>
                      <Icon name="external" size={15} />
                    </a>
                  )}
                  {selected.repo && (
                    <a
                      href={selected.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <span>View GitHub Repo</span>
                      <Icon name="github" size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
