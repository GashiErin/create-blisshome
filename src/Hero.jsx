import React, { useEffect, useState, useRef } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Phone, Plus, X } from 'lucide-react'
import { Action, Arrows, swipe, useText } from './ui'
import { phone, tel, counter, image } from './catalog'

export function Header({ categories, language, setLanguage, browse }) {
  const t = useText()
  const [panel, show] = useState('')
  const [active, activate] = useState('ballina')
  const [top, setTop] = useState(true)
  const header = useRef(null)
  const toggle = name => show(p => p === name ? '' : name)
  const close = () => show('')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id], footer[id]'))
    function update() {
      const current = sections.filter(section => section.getBoundingClientRect().top < innerHeight * .4).at(-1)
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 5
      activate(bottom ? 'kontakt' : current?.id || 'ballina')
      setTop(window.scrollY < 36)
    }
    const outside = e => { if (!header.current.contains(e.target)) close() }
    const escape = e => { if (e.key === 'Escape') close() }
    const breakpoint = matchMedia('(max-width:985px)')
    breakpoint.addEventListener('change', close)
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('pointerdown', outside)
    addEventListener('keydown', escape)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('pointerdown', outside)
      removeEventListener('keydown', escape)
      breakpoint.removeEventListener('change', close)
    }
  }, [])

  useEffect(() => {
    if (panel !== 'menu') return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [panel])

  const links = [
    ['ballina', t('Ballina', 'Home')],
    ['produktet', t('Produktet', 'Products')],
    ['projektet', t('Projektet', 'Projects')],
    ['rreth-nesh', t('Rreth nesh', 'About us')],
    ['kontakt', t('Kontakti', 'Contact')]
  ]
  const languages = [['sq', 'Shqip'], ['en', 'English']]
  const languageButtons = languages.map(([id, label]) =>
    <button key={id} aria-pressed={language === id} onClick={() => { setLanguage(id); close() }}>{label}</button>)
  const go = category => { close(); browse(category) }
  const light = !top || panel === 'menu'
  return <header ref={header} className={light ? 'header solid' : 'header'}>
    <div className="header-row">
      <a href="#ballina" className="brand" onClick={close}>
        <img src="/bliss-home-white.svg" alt="Bliss Home Furniture" width="148" height="40" />
      </a>
      <nav className="desktop-links" aria-label={t('Menuja kryesore', 'Main navigation')}>
        {links.map(([id, label]) => id === 'produktet'
          ? <div key={id} className="dropdown">
              <button className={'nav-link ' + (['koleksionet','produktet'].includes(active) ? 'active' : '')}
                aria-expanded={panel === 'products'} onClick={() => toggle('products')}>{label}<ChevronDown size={14} /></button>
              {panel === 'products' && <div className="dropdown-content product-links">
                <a href="#koleksionet" onClick={close}>{t('Koleksionet', 'Collections')} <ArrowUpRight size={17}/></a>
                {Object.entries(categories).map(([key, name]) =>
                  <button key={key} onClick={() => go(key)}>{name}</button>)}
                <button onClick={() => go('all')}>{t('Të gjitha produktet', 'All products')} <ArrowRight size={16}/></button>
              </div>}
            </div>
          : <a key={id} className={'nav-link ' + (active === id ? 'active' : '')} onClick={close} href={'#' + id}>{label}</a>)}
      </nav>
      <div className="tools">
        <div className="dropdown lang">
          <button aria-expanded={panel === 'languages'} onClick={() => toggle('languages')}
            aria-label={t('Ndrysho gjuhën', 'Change language')}>{language.toUpperCase()}<ChevronDown size={14}/></button>
          {panel === 'languages' && <div className="dropdown-content">{languageButtons}</div>}
        </div>
        <a className="phone" href={tel(phone)} onClick={close} aria-label={phone}>
          <Phone size={16} /><span>{phone}</span>
        </a>
        <button className="menu-toggle" aria-expanded={panel === 'menu'} aria-label={t('Menuja', 'Menu')} onClick={() => toggle('menu')}>
          {panel === 'menu' ? <X/> : <span/>}
        </button>
      </div>
    </div>
    {panel === 'menu' && <nav className="mobile-links">
      {links.map(([id, label]) => id === 'produktet'
        ? <details key={id}><summary>{label}<ChevronDown /></summary>
            <a href="#koleksionet" onClick={close}>{t('Koleksionet', 'Collections')}</a>
            {Object.entries(categories).map(([key, name]) =>
              <button key={key} onClick={() => go(key)}>{name}</button>)}
            <button onClick={() => go('all')}>{t('Të gjitha produktet', 'All products')}</button>
          </details>
        : <a key={id} href={'#' + id} onClick={close}>{label}<ArrowUpRight /></a>)}
      <div className="mobile-extras"><a href={tel(phone)}>{phone}</a><div>{languageButtons}</div></div>
    </nav>}
  </header>
}

const slides = [
  ['bedroom', 'hero-room', 'bedroom-taupe', '84% 53%'],
  ['kitchen', 'kitchen-porcelain', 'kitchen-porcelain', '60% 56%'],
  ['door', 'hero-door', 'door-white', '85% 55%'],
  ['walnut', 'walnut-wide', 'walnut', '62% 57%']
]

export function Hero({ items, openProduct }) {
  const t = useText()
  const [active, select] = useState(0)
  const change = delta => select(current => (current + delta + slides.length) % slides.length)
  const products = slides.map(([id]) => items.find(item => item.id === id))
  const current = products[active]
  return <section className={'hero slide-' + active} id="ballina" aria-label={t('Koleksionet kryesore', 'Featured collections')}
      {...swipe(() => change(1), () => change(-1))}>
    <div className="scenes">
      {slides.map(([id, src, , position], index) =>
        <picture key={id}>
          {index === 0 && <source media="(max-width: 720px) and (orientation: portrait)" srcSet={image('room-mobile')}/>}
          <img className={index === active ? 'scene visible' : 'scene'} alt={products[index].title}
            aria-hidden={active !== index} src={image(src)} style={{objectPosition: position}}
            fetchPriority={index === 0 ? 'high' : 'low'} draggable={false} />
        </picture>)}
    </div>
    <div className="hero-text">
      <div className="eyebrow">{t('Punuar në Kosovë', 'Made in Kosovo')}</div>
      <h1>{t('Mobilje sipas', 'Furniture made')}<br/>{t('masës suaj.', 'to measure.')}</h1>
      <Action href="#koleksionet" className="pale" icon={<ArrowRight size={20}/>}>{t('Eksploro koleksionin', 'Explore the collection')}</Action>
    </div>
    <button className="pin" onClick={() => openProduct(current)} aria-label={current.title}>
      <Plus className="pin-icon" size={21} strokeWidth={1.65}/>
      <span>{current.title}<ArrowUpRight size={16}/></span>
    </button>
    <div className="hero-bottom">
      <div className="slide-control">
        <Arrows change={change} />
        <div className="progress" aria-live="polite">{counter(active + 1)}
          <span><i style={{width: ((active+1) / slides.length * 100) + '%'}} /></span>
          <span>{counter(slides.length)}</span>
        </div>
      </div>
      <div className="previews">
        {slides.map(([id, , thumb], index) =>
          <button key={id} onClick={() => select(index)} aria-label={products[index].label}
            aria-pressed={index === active} title={products[index].label}>
            <img alt="" src={image('thumb-' + thumb)} />
          </button>)}
      </div>
    </div>
  </section>
}
