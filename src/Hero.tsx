import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Calculator, LayoutGrid, ArrowUp, Mouse, ChevronDown, X } from 'lucide-react'
import { Logo, Arrows, useSwipe, pad, sections, photoURL } from './common'
import './hero.css'

export function Header() {
  const [scrolled, setScrolled] = useState(window.scrollY > 50)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    const wide = matchMedia('(min-width: 961px)')
    const resize = () => { if (wide.matches) close() }
    window.addEventListener('scroll', onScroll, {passive:true})
    wide.addEventListener('change', resize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      wide.removeEventListener('change', resize)
    }
  }, [])

  const booking = <a className="btn btn-outline header-link" href="#contacts" onClick={close}>
    <CalendarDays aria-hidden="true"/>Записаться
  </a>
  return <header className={'header' + (scrolled ? ' scrolled' : '')}>
    <div className="wrap header-inner">
      <div className="wordmark"><Logo /><p>Премиальный детейлинг</p></div>
      <nav aria-label="Основная навигация">{sections.map(([link, label]) =>
        <a key={link} href={'#' + link}>{label}</a>)}</nav>
      {booking}
      <button className="menu-toggle" aria-label="Открыть меню" aria-expanded={open} aria-controls="menu"
        onClick={() => {menu.current?.showModal(); setOpen(true)}}><span/><span/></button>
    </div>
    <dialog className="menu" id="menu" ref={menu} onClose={() => setOpen(false)} aria-label="Меню">
      <div className="wrap menu-heading"><Logo close={close} />
        <button className="menu-toggle" onClick={close} aria-label="Закрыть меню"><X size={29} /></button>
      </div>
      <nav className="wrap" aria-label="Мобильная навигация">
        {sections.map(([link,label],i) =>
          <a key={link} href={'#' + link} onClick={close}><small>{pad(i+1)}</small>{label}</a>)}
        <a className="btn btn-primary" href="#contacts" onClick={close}><CalendarDays aria-hidden="true"/>Записаться</a>
      </nav>
    </dialog>
  </header>
}

const shots = [
  { id: 'hero', alt: 'Графитовое спортивное купе в свете студийных ламп' },
  { id: 'cabin', alt: 'Кожаные сиденья коньячного оттенка после ухода' },
  { id: 'wheel', alt: 'Зеркальная поверхность диска и жёлтый тормозной суппорт' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [visited, setVisited] = useState([0])
  const stage = useRef<HTMLDivElement>(null)
  function step(dir: number) {
    const next = (index + dir + shots.length) % shots.length
    setVisited(ids => ids.includes(next) ? ids : [...ids, next])
    setIndex(next)
  }
  const swipe = useSwipe(step)
  useEffect(() => {
    const enabled = matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 961px)')
    const draw = () => {
      if (window.scrollY <= window.innerHeight * 1.4) {
        stage.current?.style.setProperty('--shift', enabled.matches ? window.scrollY * .13 + 'px' : '0px')
      }
    }
    draw()
    window.addEventListener('scroll', draw, { passive:true })
    enabled.addEventListener('change', draw)
    return () => {
      window.removeEventListener('scroll', draw)
      enabled.removeEventListener('change', draw)
    }
  }, [])

  return <>
    <section className="hero" id="top" aria-labelledby="headline" {...swipe}>
      <div className="hero-stage" ref={stage}>
        {shots.map(({id, alt}, i) => visited.includes(i) &&
          <img key={id} className={'shot shot-' + id + (index === i ? ' active' : '')}
            src={photoURL(id)} srcSet={photoURL(id + '-sm') + ' 940w, ' + photoURL(id) + ' 1672w'}
            sizes="(max-width:960px) 144vw, 100vw" fetchPriority={i === 0 ? 'high' : 'auto'}
            aria-hidden={i !== index} alt={alt} />)}
      </div>
      <div className="wrap hero-copy">
        <h1 id="headline">Детали<br/>решают всё.</h1>
        <p className="intro">Профессиональный детейлинг. Возвращаем автомобилю характер, защищаем его и&nbsp;сохраняем безупречный внешний вид.</p>
        <div className="hero-actions">
          <a href="#calculator" className="btn btn-primary"><Calculator aria-hidden="true"/>Рассчитать стоимость</a>
          <a href="#works" className="work-link"><LayoutGrid size={18} aria-hidden="true"/>Смотреть работы</a>
        </div>
      </div>
      <div className="wrap hero-controls">
        <a href="#services" className="down"><Mouse size={20} aria-hidden="true"/><span>Листайте вниз</span><ChevronDown size={18} aria-hidden="true"/></a>
        <div className="thumbnails" role="group" aria-label="Выбор ракурса">
          {shots.map(({id, alt}, i) => <button type="button" key={id}
            className={'thumb thumb-' + id} aria-label={alt} aria-pressed={i === index}
            onClick={() => step(i - index)}>
            <img src={photoURL(id + '-sm')} alt="" decoding="async" fetchPriority="low" />
          </button>)}
        </div>
        <div className="pager" role="group" aria-label="Фотографии студии"
          onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}>
          <div className="pagination" aria-live="polite">
            <span className="visually-hidden">{shots[index].alt}. Слайд </span>
            {pad(index + 1)}
            <span className="track"><span style={{transform: 'translateX(' + index * 100 + '%)'}} /></span>
            <span className="visually-hidden"> из </span><span className="count">{pad(shots.length)}</span>
          </div>
          <Arrows step={step} label="слайд" />
        </div>
      </div>
    </section>
  </>
}

export function Footer() {
  return <footer>
    <div className="wrap">
      <Logo/>
      <p>APEX Detailing <span>/</span> Концепт для портфолио</p>
      <a href="#top" className="circle" aria-label="Наверх"><ArrowUp /></a>
    </div>
  </footer>
}
