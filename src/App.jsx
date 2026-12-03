import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, LockKeyhole, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { chapters } from './data/chapters'
import { gifts } from './data/gifts'
import { useChristmasDate } from './hooks/useChristmasDate'
import { storageService } from './services/storageService'
import './App.css'

const Snow = () => (
  <div className="snow" aria-hidden="true">
    {Array.from({ length: 24 }, (_, index) => (
      <span key={index} style={{ '--i': index, '--x': `${(index * 37) % 100}%`, '--d': `${7 + (index % 8)}s` }} />
    ))}
  </div>
)

function storyParagraph(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|la J|Javiero)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>
    if (part === 'la J') return <strong className="story-emphasis" key={index}>{part}</strong>
    if (part === 'Javiero') return <em key={index}>{part}</em>
    return part
  })
}

function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  return (
    <div className="music-player" aria-label="Reproductor de música">
      <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pausar música' : 'Activar música'}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
        <span>{playing ? 'Pausar' : 'Instrumental'}</span>
      </button>
      <button type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Activar sonido' : 'Silenciar'}>
        {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
      </button>
    </div>
  )
}

function Welcome() {
  const navigate = useNavigate()
  const { unlockedCount, countdown } = useChristmasDate()
  const [opening, setOpening] = useState(false)
  const open = () => {
    storageService.setStarted()
    setOpening(true)
    window.setTimeout(() => navigate(unlockedCount === 0 ? '/espera' : '/dedicatoria'), 900)
  }

  return (
    <main className="welcome">
      <Snow />
      <div className="gold-stars" aria-hidden="true" />
      <AnimatePresence>
        {opening && <motion.div className="cinematic-wipe" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} exit={{ opacity: 0 }} />}
      </AnimatePresence>
      <div className="cover">
        <div className="tiny-sprig" aria-hidden="true">✦</div>
        <p className="cover-name">Mi dulcito de coco</p>
        <h1>Antes de que<br />llegara la Navidad</h1>
        <div className="cover-rule"><span /></div>
        <p className="cover-subtitle">Hay historias que no comienzan cuando dos personas se conocen, sino cuando finalmente empiezan a mirarse de otra manera.</p>
        <button className="primary-button" type="button" onClick={open}>Abrir nuestra historia <ArrowRight size={17} /></button>
        {unlockedCount === 0 && (
          <div className="countdown" aria-label="Cuenta regresiva">
            {Object.entries(countdown).map(([label, value]) => (
              <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label === 'days' ? 'días' : label === 'hours' ? 'horas' : label === 'minutes' ? 'min' : 'seg'}</span></div>
            ))}
          </div>
        )}
      </div>
      <div className="christmas-composition" aria-hidden="true">
        <div className="book-spine" />
        <div className="book">
          <span className="book-line" /><span className="book-star">★</span>
        </div>
        <div className="candle candle-one" /><div className="candle candle-two" />
        <div className="pine pine-one" /><div className="pine pine-two" />
        <div className="christmas-orb" />
      </div>
      <MusicPlayer />
    </main>
  )
}

function WaitPage() {
  const { countdown } = useChristmasDate()
  return (
    <main className="waiting-page">
      <Snow />
      <div className="waiting-card">
        <p className="eyebrow">1 de diciembre de 2026</p>
        <h1>Nuestra historia comienza pronto</h1>
        <p>Los capítulos aparecerán cada día, a partir de la medianoche en República Dominicana.</p>
        <div className="countdown large">
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
          ))}
        </div>
        <Link className="text-button" to="/">Volver a la portada</Link>
      </div>
    </main>
  )
}

function Dedication() {
  return (
    <main className="dedication-page">
      <div className="dedication-ornament">✦</div>
      <motion.article initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="dedication-copy">
        <p className="eyebrow">Dedicado con todo el cariño</p>
        <h1>Para mi dulcito de coco.</h1>
        <div className="dedication-text">
          <p>Hay historias que merecen ser contadas despacio. Esta es una de ellas.</p>
          <p>Una historia de dos personas que se conocían desde mucho antes de imaginar todo lo que llegarían a significar la una para la otra.</p>
          <p>Estas páginas guardan recuerdos, sentimientos, errores, aprendizajes y pequeños momentos que terminaron construyendo algo especial.</p>
          <p>No es una historia perfecta. Es nuestra historia, contada de una manera diferente.</p>
        </div>
        <Link className="primary-button dark" to="/calendario">Comenzar a leer <ArrowRight size={17} /></Link>
      </motion.article>
    </main>
  )
}

function CalendarPage() {
  const { unlockedCount } = useChristmasDate()
  const read = storageService.getRead()
  return (
    <main className="calendar-page">
      <header className="editorial-header">
        <Link to="/" className="brand-mark">N</Link>
        <Link className="back-link" to="/dedicatoria"><ArrowLeft size={16} /> Dedicatoria</Link>
      </header>
      <section className="calendar-heading">
        <p className="eyebrow">Diciembre 2026</p>
        <h1>Dieciocho páginas de nosotros</h1>
        <div className="progress-track"><span style={{ width: `${(unlockedCount / 18) * 100}%` }} /></div>
        <p>{unlockedCount} de 18 capítulos disponibles</p>
      </section>
      <section className="chapter-grid">
        {chapters.map((chapter) => {
          const unlocked = chapter.id <= unlockedCount
          const isRead = read.includes(chapter.id)
          const current = unlocked && chapter.id === unlockedCount
          const status = !unlocked ? 'Bloqueado' : isRead ? 'Leído' : 'Disponible'
          return (
            <motion.article key={chapter.id} className={`chapter-card ${!unlocked ? 'locked' : ''} ${current ? 'current' : ''}`} whileHover={unlocked ? { y: -5 } : undefined}>
              {unlocked ? (
                <Link to={`/capitulo/${chapter.id}`} onClick={() => storageService.markRead(chapter.id)}>
                  <span className="chapter-number">{String(chapter.id).padStart(2, '0')}</span>
                  <h2>{chapter.title}</h2>
                  <span className="chapter-status"><i /> {status}</span>
                </Link>
              ) : (
                <div>
                  <LockKeyhole className="lock-icon" size={17} />
                  <span className="chapter-number">{String(chapter.id).padStart(2, '0')}</span>
                  <h2>{chapter.title}</h2>
                  <span className="chapter-status">{status}</span>
                </div>
              )}
            </motion.article>
          )
        })}
      </section>
    </main>
  )
}

function PhotoGallery({ onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Galería fotográfica">
      <div className="gallery-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
        <p className="eyebrow">Galería</p>
        <h2>Momentos que esperan una fotografía</h2>
        <p>Coloca las imágenes reales en <code>public/images/photos/</code>. No se mostrarán fotografías inventadas.</p>
      </div>
    </div>
  )
}

function GiftReveal({ chapterId }) {
  const gift = gifts[chapterId]
  const [revealed, setRevealed] = useState(false)
  const [gallery, setGallery] = useState(false)
  if (!gift) return null
  return (
    <section className="gift-section">
      {!revealed ? (
        <button className="gift-button" type="button" onClick={() => setRevealed(true)}>
          <span>Una sorpresa adicional</span>
          Revelar sorpresa
        </button>
      ) : (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="gift-reveal">
          <p className="eyebrow">Sorpresa del capítulo</p>
          <h3>{gift.title}</h3>
          <p>{gift.message}</p>
          {gift.kind === 'photos' && <button className="text-button" type="button" onClick={() => setGallery(true)}>Abrir galería</button>}
          {gift.kind === 'invitation' && (
            <div className="invitation-card">
              <CalendarDays size={22} />
              <p>Te invito a encontrarnos personalmente para vivir lo que esta historia ha venido preparando.</p>
            </div>
          )}
        </motion.div>
      )}
      {gallery && <PhotoGallery onClose={() => setGallery(false)} />}
    </section>
  )
}

function ChapterReader() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { unlockedCount } = useChristmasDate()
  const reduceMotion = useReducedMotion()
  const chapterId = Number(id)
  const chapter = chapters.find((item) => item.id === chapterId)
  const [pageIndex, setPageIndex] = useState(Math.min(storageService.getProgress(chapterId) || 0, (chapter?.pages.length || 1) - 1))
  const [touchHint, setTouchHint] = useState(null)
  const touchHintTimer = useRef(null)
  const pageDotsRef = useRef(null)

  useEffect(() => {
    if (chapterId > unlockedCount) navigate('/calendario', { replace: true })
  }, [chapterId, unlockedCount, navigate])
  useEffect(() => storageService.setProgress(chapterId, pageIndex), [chapterId, pageIndex])
  useEffect(() => () => window.clearTimeout(touchHintTimer.current), [])
  useEffect(() => {
    pageDotsRef.current?.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [pageIndex])

  if (!chapter) return <Navigate to="/404" replace />
  const page = chapter.pages[pageIndex]
  const goToPage = (next) => setPageIndex(Math.max(0, Math.min(chapter.pages.length - 1, next)))
  const flashTouchHint = (side) => {
    setTouchHint(side)
    window.clearTimeout(touchHintTimer.current)
    touchHintTimer.current = window.setTimeout(() => setTouchHint(null), 240)
  }
  const turnPage = (side) => {
    flashTouchHint(side)
    goToPage(pageIndex + (side === 'previous' ? -1 : 1))
  }
  const isChapterOne = chapterId === 1

  return (
    <main className="reader-page">
      <header className="reader-header">
        <Link to="/calendario"><ArrowLeft size={16} /> Índice</Link>
        <span>Capítulo {chapterId} · Página {pageIndex + 1} de {chapter.pages.length}</span>
        <span>{storageService.getProgress(chapterId) === pageIndex ? 'Guardado' : ''}</span>
      </header>
      <div className="chapter-progress"><span style={{ width: `${((pageIndex + 1) / chapter.pages.length) * 100}%` }} /></div>
      <div className="book-stage">
        <AnimatePresence mode="wait">
          <motion.article
            key={pageIndex}
            className={`book-page page-${page.kind}`}
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
          >
            {isChapterOne && page.kind === 'cover' && (
              <div className="chapter-one-cover">
                <span className="cover-flourish" aria-hidden="true">✦</span>
                <p className="chapter-kicker">Capítulo 01</p>
                <h1>{chapter.title}</h1>
                <span className="chapter-cover-rule" />
                <p className="chapter-date">31 de diciembre</p>
                <span className="cover-flourish lower" aria-hidden="true">✦</span>
              </div>
            )}
            {!isChapterOne && pageIndex === 0 && (
              <div className="portadilla">
                <p>Capítulo {String(chapterId).padStart(2, '0')}</p>
                <h1>{chapter.title}</h1>
                {chapter.subtitle && <h2>{chapter.subtitle}</h2>}
                <div className="flourish">✦</div>
              </div>
            )}
            {isChapterOne && page.kind === 'text' && (
              <div className="story-page-copy">
                {page.paragraphs.map((paragraph) => <p key={paragraph}>{storyParagraph(paragraph)}</p>)}
              </div>
            )}
            {isChapterOne && page.kind === 'bracelet' && (
              <div className="bracelet-page">
                <p className="eyebrow">Un pequeño recuerdo</p>
                <div className="bracelet-illustration" aria-label="Ilustración de una pulsera con la letra J">
                  <span className="bracelet-loop" />
                  <span className="bracelet-charm">J</span>
                </div>
                <div className="story-page-copy">
                  {page.paragraphs.map((paragraph) => <p key={paragraph}>{storyParagraph(paragraph)}</p>)}
                </div>
              </div>
            )}
            {isChapterOne && page.kind === 'closing' && (
              <div className="chapter-closing">
                <span className="closing-ornament" aria-hidden="true">✦</span>
                <blockquote>{page.text}</blockquote>
                <p className="closing-final-line">{page.finalLine}</p>
                <p className="closing-invitation">La historia continúa en el capítulo 2.</p>
                <Link className="closing-calendar-link" to="/calendario">Volver al calendario <ArrowRight size={16} /></Link>
              </div>
            )}
            {!isChapterOne && page.kind === 'closing' && (
              <div className="chapter-closing">
                <span className="closing-ornament" aria-hidden="true">✦</span>
                <blockquote>{storyParagraph(page.text)}</blockquote>
                {page.finalLine && <p className="closing-final-line">{storyParagraph(page.finalLine)}</p>}
                {chapter.closingMessage && <p className="closing-invitation">{chapter.closingMessage}</p>}
                <Link className="closing-calendar-link" to="/calendario">Volver al calendario <ArrowRight size={16} /></Link>
              </div>
            )}
            {!isChapterOne && page.kind === 'quote' ? <blockquote>{page.text}</blockquote> : null}
            {!isChapterOne && page.kind === 'text' && (
              <div className="page-text">
                {page.paragraphs ? (
                  <div className="story-page-copy">
                    {page.heading && <h2 className="story-section-heading">{page.heading}</h2>}
                    {page.paragraphs.map((paragraph, index) => <p className={index === 0 ? 'dropcap' : undefined} key={paragraph}>{storyParagraph(paragraph)}</p>)}
                  </div>
                ) : (
                  <>
                    {pageIndex > 0 && <p className="dropcap">{page.text}</p>}
                    {pageIndex === 0 && <p>{chapter.introduction}</p>}
                  </>
                )}
                {page.note && <span className="editing-note">{page.note}</span>}
              </div>
            )}
            {pageIndex === chapter.pages.length - 1 && <GiftReveal chapterId={chapterId} />}
            <button
              type="button"
              className={`page-hotspot page-hotspot-previous ${touchHint === 'previous' ? 'is-active' : ''}`}
              aria-label="Tocar el lateral izquierdo para ir a la página anterior"
              disabled={pageIndex === 0}
              onPointerDown={() => flashTouchHint('previous')}
              onPointerCancel={() => setTouchHint(null)}
              onClick={() => turnPage('previous')}
            >
              <ArrowLeft className="hotspot-indicator" size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`page-hotspot page-hotspot-next ${touchHint === 'next' ? 'is-active' : ''}`}
              aria-label="Tocar el lateral derecho para ir a la página siguiente"
              disabled={pageIndex === chapter.pages.length - 1}
              onPointerDown={() => flashTouchHint('next')}
              onPointerCancel={() => setTouchHint(null)}
              onClick={() => turnPage('next')}
            >
              <ArrowRight className="hotspot-indicator" size={20} aria-hidden="true" />
            </button>
          </motion.article>
        </AnimatePresence>
      </div>
      <footer className="reader-controls">
        <button type="button" aria-label="Página anterior" onClick={() => goToPage(pageIndex - 1)} disabled={pageIndex === 0}><ArrowLeft size={18} /><span>Anterior</span></button>
        <div className="page-dots" ref={pageDotsRef}>
          {chapter.pages.map((_, index) => <button key={index} aria-label={`Ir a página ${index + 1}`} className={index === pageIndex ? 'active' : ''} onClick={() => goToPage(index)} />)}
        </div>
        {pageIndex === chapter.pages.length - 1 ? (
          <Link className="next-link" to="/calendario">Índice <ArrowRight size={18} /></Link>
        ) : (
          <button type="button" aria-label="Página siguiente" onClick={() => goToPage(pageIndex + 1)}>Siguiente <ArrowRight size={18} /></button>
        )}
      </footer>
      {chapterId === 18 && pageIndex === chapter.pages.length - 1 && (
        <Link className="final-discover" to="/final">Descubrir la última sorpresa <ArrowRight size={17} /></Link>
      )}
    </main>
  )
}

function FinalPage() {
  const [revealed, setRevealed] = useState(false)
  return (
    <main className="final-page">
      <Snow />
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="final-card">
        {!revealed ? (
          <>
            <p className="eyebrow">El último capítulo no termina aquí</p>
            <h1>Hay una pregunta que merece ser dicha mirándote a los ojos.</h1>
            <button className="primary-button" type="button" onClick={() => setRevealed(true)}>Descubrir la última sorpresa</button>
          </>
        ) : (
          <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="final-seal">18</div>
            <p className="eyebrow">Una invitación personal</p>
            <h1>¿Me acompañas a dar el siguiente paso?</h1>
            <p className="invitation-message">Mi dulcito de coco, te invito a encontrarnos personalmente. Algunas palabras tienen que decirse cerca, frente a frente y con el corazón tranquilo.</p>
            <Link className="text-button light" to="/capitulo/18">Volver al último capítulo</Link>
          </motion.div>
        )}
      </motion.section>
    </main>
  )
}

function NotFound() {
  return <main className="not-found"><p className="eyebrow">404</p><h1>Esta página aún no forma parte de la historia.</h1><Link className="primary-button dark" to="/">Volver al comienzo</Link></main>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/espera" element={<WaitPage />} />
        <Route path="/dedicatoria" element={<Dedication />} />
        <Route path="/calendario" element={<CalendarPage />} />
        <Route path="/capitulo/:id" element={<ChapterReader />} />
        <Route path="/final" element={<FinalPage />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
