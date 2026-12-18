import React, { useState } from 'react'
import { ArrowUpRight, ArrowUp, MapPin, Play, Plus } from 'lucide-react'
import { Action, Arrows, Modal, Photo, swipe, useText } from './ui'
import { counter, directions, facebook, image, instagram, phone, secondaryPhone, tel, whatsapp } from './catalog'

export function Projects() {
  const t = useText()
  const [i, select] = useState(0)
  const shots = ['atelier', 'atelier-2', 'atelier-3', 'atelier-4', 'atelier-5']
  const change = delta => select((i + delta + shots.length) % shots.length)
  return <section className="projects" id="projektet">
    <div className="project-image" {...swipe(() => change(1), () => change(-1))}>
      <Photo src={shots[i]} alt={'GB Showroom · ' + counter(i+1)}/>
    </div>
    <div className="project-info">
      <span className="eyebrow">{t('Projektet', 'Projects')}</span>
      <h2>GB Showroom</h2>
      <p>{t('Në sallonin e fustaneve në Suharekë, një banak i lakuar pret vizitorët. Ulëset dhe tavolinat e ulëta krijojnë vende për t’u ndalur mes provave.',
        'A curved reception desk welcomes visitors into this bridal showroom in Suharekë. Lounge seating and low tables offer a place to pause between fittings.')}</p>
      <dl>
        <div><dt>{t('Vendndodhja', 'Location')}</dt><dd>{t('Suharekë, Kosovë', 'Suharekë, Kosovo')}</dd></div>
        <div><dt>{t('Dizajni', 'Design')}</dt><dd>VEGZA Design</dd></div>
        <div><dt>{t('Punimi', 'Fabrication')}</dt><dd>Bliss Home</dd></div>
      </dl>
      <div className="project-nav">
        <Arrows change={change}/>
        <span aria-live="polite">{counter(i+1)} / {counter(shots.length)}</span>
      </div>
    </div>
  </section>
}

export function About() {
  const t = useText()
  const [watching, setWatching] = useState(false)
  return <section className="about page-space" id="rreth-nesh">
    <div className="about-intro">
      <div className="eyebrow">{t('Rreth nesh', 'About us')}</div>
      <h2>{t('Nga punishtja jonë në Vushtrri, në shtëpinë tuaj.', 'From our workshop in Vushtrri to your home.')}</h2>
      <p>{t('Te Bliss Home prodhojmë mobilje dhe dyer të brendshme sipas masës. Në sallonin tonë mund të shihni modelet nga afër, të krahasoni ngjyrat dhe të planifikoni hapësirën bashkë me ne.',
        'At Bliss Home we build furniture and interior doors to measure. Visit our showroom to see the designs up close, compare finishes and plan your space with us.')}</p>
      <button className="text-link" onClick={() => setWatching(true)}>{t('Shiko sallonin', 'Watch the showroom tour')}<Play size={15}/></button>
    </div>
    <div className="studio-images">
      <img loading="lazy" alt={t('Detaj i ormanit', 'Wardrobe detail')} src={image('walnut-side')}/>
      <button onClick={() => setWatching(true)} aria-label={t('Luaj videon', 'Play video')}>
        <img loading="lazy" alt={t('Dyer në sallonin tonë', 'Doors in our showroom')} src={image('studio')}/>
        <span className="round"><Play size={23} fill="currentColor"/></span>
      </button>
      <img loading="lazy" alt={t('Kuzhinë me vitrinë', 'Kitchen with display cabinet')} src={image('glass')}/>
    </div>
    {watching && <Modal className="tour" title="Bliss Home" close={() => setWatching(false)}>
      <video controls autoPlay muted playsInline src="/showroom.mp4" poster={image('studio')}/>
    </Modal>}
  </section>
}

export function Contact({ categories, browse }) {
  const t = useText()
  const message = t('Përshëndetje Bliss Home! Do të doja të flisnim për një porosi sipas masës.',
    'Hello Bliss Home! I would like to discuss a made-to-measure order.')
  const faq = [
    [t('Si mund të kërkoj një ofertë?', 'How do I get a quote?'),
      t('Hapni modelin që ju pëlqen, zgjidhni ngjyrën dhe dërgoni një kërkesë në WhatsApp. Nëse keni përmasat dhe një fotografi të hapësirës, bashkëngjitini në bisedë.',
        'Open a design, choose a finish and request a quote on WhatsApp. If you have measurements and a photo of your space, include them in the chat.')],
    [t('A mund ta shoh ngjyrën nga afër?', 'Can I see the finish in person?'),
      t('Po, vizitoni sallonin në Vushtrri për të krahasuar mostrat. Ngjyrat shtesë në faqe janë vizualizime. Nuancën dhe disponueshmërinë i konfirmojmë bashkë para porosisë.',
        'Yes, visit our Vushtrri showroom to compare samples. Additional online colors are digital previews. We confirm the exact finish and availability with you before ordering.')],
    [t('Ku ndodhet salloni?', 'Where can I find the showroom?'),
      t('Na gjeni në magjistralen Prishtinë – Vushtrri, në Stanofc. Jemi të hapur nga e hëna deri të shtunën, 09:00–19:00.',
        'Find us on the Prishtina–Vushtrri road in Stanofc. We are open Monday to Saturday, 09:00–19:00.')]
  ]
  return <footer id="kontakt">
    <div className="contact page-space">
      <div>
        <div className="eyebrow">{t('Kontakti', 'Contact')}</div>
        <h2>{t('Flasim për projektin tuaj?', 'Let’s talk about your project.')}</h2>
        <Action target="_blank" rel="noopener noreferrer" href={whatsapp(message)}>{t('Na shkruani në WhatsApp', 'Chat on WhatsApp')}</Action>
      </div>
      <div className="faq">
        {faq.map(([q, a]) => <details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}
      </div>
    </div>
    <div className="footer page-space">
      <div className="footer-grid">
        <div><a href="#ballina"><img className="footer-brand" src="/bliss-home.svg" alt="Bliss Home Furniture" loading="lazy" /></a>
          <a href={tel(phone)}>{phone}</a>
          <a href={tel(secondaryPhone)}>{secondaryPhone}</a>
        </div>
        <div><h3>{t('Salloni', 'Showroom')}</h3>
          <p>Magjistralja Prishtinë – Vushtrri<br/>Rr. Nazmi Zhegrova<br/>Stanofc, {t('Kosovë', 'Kosovo')}</p>
          <p>{t('Hënë – Shtunë', 'Mon – Sat')} &nbsp; 09:00–19:00</p>
          <a className="map" href={directions} target="_blank" rel="noopener noreferrer"><MapPin size={15}/>{t('Hap hartën', 'Open map')}</a>
        </div>
        <div><h3>{t('Produktet', 'Products')}</h3>
          {Object.entries(categories).map(([id, name]) => <button key={id} onClick={() => browse(id)}>{name}</button>)}
        </div>
        <div><h3>{t('Na ndiqni', 'Connect')}</h3>
          {[[facebook,'Facebook'],[instagram,'Instagram'],[whatsapp(message),'WhatsApp'],['viber://chat?number=%2B38348805807','Viber']].map(([link, label]) =>
            <a href={link} key={label} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14}/></a>)}
        </div>
      </div>
      <div className="fine-print"><span>© {new Date().getFullYear()} Bliss Home SH.P.K.</span>
        <a href="#ballina">{t('Kthehu në fillim', 'Back to top')} <ArrowUp size={16}/></a>
      </div>
    </div>
  </footer>
}
