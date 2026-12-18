import React, { useState } from 'react'
import { ArrowUpRight, ArrowUp, MapPin, Phone, Play, Plus } from 'lucide-react'
import { Action, Modal, useText } from './ui'
import { directions, facebook, image, instagram, mapEmbed, phone, secondaryPhone, tel, whatsapp } from './catalog'

export function Location() {
  const t = useText()
  return <section className="location" id="lokacioni" aria-labelledby="location-title">
    <iframe id="projektet" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
      title={t('Lokacioni i përafërt në Google Maps', 'Approximate location on Google Maps')}
      src={mapEmbed(t('sq', 'en'))} allowFullScreen />
    <div className="location-info">
      <span className="eyebrow">{t('Lokacioni', 'Location')}</span>
      <h2 id="location-title">{t('Magjistralja Vushtrri–Prishtinë', 'Vushtrri–Prishtina highway')}</h2>
      <p>{t('Harta tregon lokacionin e përafërt. Na telefononi për udhëzime deri te salloni.',
        'The pin shows an approximate location. Call us for directions to the showroom.')}</p>
      <div className="location-actions">
        <Action href={directions} target="_blank" rel="noopener noreferrer">
          {t('Hap në Google Maps', 'Open in Google Maps')}
        </Action>
        <a href={tel(phone)}><Phone size={16}/>{phone}</a>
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
          <a className="map" href="#lokacioni"><MapPin size={15}/>{t('Hap hartën', 'Open map')}</a>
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
