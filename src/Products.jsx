import React, { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Expand, Images, MessageCircle, Phone, Plus, Shrink } from 'lucide-react'
import { Action, Arrows, Modal, Photo, Swatches, swipe, useText } from './ui'
import { counter, image, phone, tel, whatsapp } from './catalog'

export function Collections({ items, categories, browse, openProduct }) {
  const t = useText()
  const [category, setCategory] = useState(() => Object.keys(categories)[0])
  const [finish, setFinish] = useState(0)
  const current = items.find(item => item.category === category && item.finishes.length)
    || items.find(item => item.category === category)
  const choose = key => { if (category !== key) { setFinish(0); setCategory(key) } }
  const preview = React.useRef(null)
  const hover = React.useRef()
  useEffect(() => () => clearTimeout(hover.current), [])
  function previewCategory(event, key) {
    if (event.pointerType !== 'mouse' || category === key || hover.current) return
    hover.current = setTimeout(() => { choose(key); hover.current = undefined }, 100)
  }
  function cancelPreview() {
    clearTimeout(hover.current)
    hover.current = undefined
  }
  const changeFinish = delta => {
    const count = current.finishes.length
    if (count) setFinish((finish + delta + count) % count)
  }
  const selectCategory = key => {
    cancelPreview()
    if (category === key || window.matchMedia('(hover: hover)').matches) return browse(key)
    choose(key)
    if (preview.current.getBoundingClientRect().top < 75) preview.current.scrollIntoView({ block: 'start' })
  }
  return <section className="collections page-space" id="koleksionet">
    <div className="collection-list">
      <h2 className="eyebrow">{t('Koleksionet', 'Collections')}</h2>
      <div className="category-buttons">
        {Object.entries(categories).map(([key, name], i) =>
          <button key={key} onPointerMove={e => previewCategory(e, key)} onPointerLeave={cancelPreview}
            onClick={() => selectCategory(key)} aria-pressed={key === category}>
            <span>{counter(i+1)}</span>{name}<ArrowRight />
          </button>)}
      </div>
      <button className="text-link" onClick={() => browse('all')}>{t('Të gjitha produktet', 'All products')}<ArrowUpRight size={17} /></button>
    </div>
    <div className="collection-preview" ref={preview}>
      <button className="collection-main" onClick={() => openProduct(current, finish)} aria-label={current.title}
          {...swipe(() => changeFinish(1), () => changeFinish(-1))}>
        <Photo src={category === 'doors' ? 'wide-' + current.finishes[finish].key : current.photos[finish]} alt={current.title} className={category}/>
        <span className="round"><ArrowUpRight/></span>
      </button>
      <div className="collection-row">
        <div className="finish-label" aria-live="polite">
          <button onClick={() => browse(category)}>{categories[category]} <ArrowUpRight size={15} /></button>
          <span>{current.finishes[finish]?.name || current.title}
            {finish > 0 && t(' · Vizualizim', ' · Preview')}</span>
        </div>
        <Swatches product={current} active={finish} select={setFinish}/>
      </div>
    </div>
  </section>
}

function ProductCard({ product, openProduct }) {
  const t = useText()
  const [selected, set] = useState(0)
  const finish = product.finishes[selected]
  return <article className="product">
    <button className="product-title" aria-label={product.title} onClick={() => openProduct(product, selected)}>
      <div className="product-image">
        {product.card ? <picture className="photo">
          <source media="(max-width: 720px), (max-width: 1900px) and (max-resolution: 1.5dppx)"
            srcSet={image(product.card)} />
          <img loading="lazy" decoding="async" src={image(product.photos[0])} alt={product.title} />
        </picture> : <Photo src={product.photos[selected]} alt={finish?.name || product.title} />}
        {product.angles.length > 0 && <span className="view-count" aria-hidden="true">
          <Images size={15} />{product.angles.length}
        </span>}
        <span className="round"><ArrowUpRight/></span>
      </div>
      <h3>{product.title}</h3>
    </button>
    {finish && <div className="product-finish">
      <Swatches product={product} active={selected} select={set} compact />
      <span>{finish.name}{selected > 0 && t(' · Vizualizim', ' · Preview')}</span>
    </div>}
  </article>
}

export function Catalog({ items, categories, filter, setFilter, openProduct }) {
  const t = useText()
  const [more, expand] = useState(false)
  const all = filter === 'all'
  const filtered = all ? items : items.filter(item => item.category === filter)
  const visible = all && !more ? filtered.slice(0, 8) : filtered
  return <section className="catalog page-space" id="produktet">
    <div className="shop-title">
      <h2>{t('Produktet', 'Products')}<sup>{counter(filtered.length)}</sup></h2>
      <div className="filters" role="group" aria-label={t('Kategoritë', 'Categories')}>
        {Object.entries({all:t('Të gjitha', 'All'), ...categories}).map(([key, name]) =>
          <button key={key} aria-pressed={key === filter} onClick={() => { setFilter(key); expand(false) }}>{name}</button>)}
      </div>
    </div>
    <div className="product-grid" data-category={filter}>
      {visible.map(product => <ProductCard product={product} key={product.id} openProduct={openProduct}/>)}
    </div>
    {all && !more && <Action className="more" onClick={() => expand(true)}
      icon={<Plus size={18}/>}>{t('Shfaq të gjitha', 'View all') + ' (' + items.length + ')'}</Action>}
  </section>
}

export function ProductModal({ product, index, setIndex, close }) {
  const t = useText()
  const [large, zoom] = useState(false)
  // Size the viewer to its opening shot. Keep controls still when switching angles.
  const [ratio, setRatio] = useState()
  const selected = index < product.finishes.length ? index : 0
  const finish = product.finishes[selected]
  const src = product.photos[index]
  const count = product.photos.length
  const change = delta => setIndex((index + count + delta) % count)
  const caption = [product.title, finish?.name].filter(Boolean).join(' · ')
  const message = t('Përshëndetje Bliss Home! A mund të më dërgoni një ofertë për këtë produkt?',
    'Hello Bliss Home! Could you send me a quote for this item?') + '\n' + caption + '\n' + window.location.href
  const onKey = e => {
    if (e.key === 'ArrowLeft') change(-1)
    if (e.key === 'ArrowRight') change(1)
  }
  useEffect(() => {
    if (count < 2) return
    const next = new Image()
    next.src = image(product.photos[(index + 1) % count])
  }, [index, count, product])
  return <Modal title={caption} close={large ? () => zoom(false) : close}
      className={'product-modal' + (large ? ' full' : '')} onKeyDown={onKey}>
    <div className="product-view" style={{ '--ratio': ratio }} {...swipe(() => change(1), () => change(-1))}>
      <button className="zoom" aria-label={large ? t('Zvogëlo', 'Reduce') : t('Zmadho', 'Enlarge')} onClick={() => zoom(!large)}>
        <Photo src={src} alt={caption} eager onLoad={({currentTarget: img}) => {
          if (!ratio) setRatio(img.naturalWidth / img.naturalHeight)
        }}/>
        <span className="round">{large ? <Shrink size={19}/> : <Expand size={19}/>}</span>
      </button>
      {count > 1 && <div className="gallery-control"><Arrows change={change}/><span>{counter(index+1)} / {counter(count)}</span></div>}
    </div>
    <div className="product-info">
      <span className="eyebrow">{product.label}</span>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      {index === 0 && product.note && <p className="retouch-note">{product.note}</p>}
      {finish && <div className="options">
        <div aria-live="polite">{t('Ngjyra', 'Finish')} <span> / </span> {finish.name}</div>
        <Swatches product={product} active={selected} select={setIndex}/>
        <p className="note">{selected === 0 ? t('Ngjyra në fotografinë origjinale.', 'Finish in the original photo.') :
          t('Vizualizim i ngjyrës. Konfirmoni nuancën dhe disponueshmërinë me ne.', 'Digital preview. Contact us to confirm the shade and availability.')}</p>
      </div>}
      {product.angles.length > 0 && <div className="angle-list">
        {product.angles.map((photoIndex,i) => <button key={photoIndex} onClick={() => setIndex(photoIndex)}
          aria-pressed={photoIndex === index || (i === 0 && selected > 0)}>
          <img alt={t('Pamja ', 'View ') + (i+1)} src={image(product.photos[photoIndex])} /></button>)}
      </div>}
      <div className="inquiry">
        <Action href={whatsapp(message)} target="_blank" rel="noopener noreferrer" icon={<MessageCircle size={18}/>}>
          {t('Kërko ofertë në WhatsApp', 'Get a quote on WhatsApp')}
        </Action>
        <a className="call" href={tel(phone)}><Phone size={16}/>{phone}</a>
      </div>
    </div>
  </Modal>
}
