import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { image } from './catalog'

export const Language = React.createContext((sq) => sq)
export const useText = () => React.useContext(Language)

export function swipe(onNext, onPrevious) {
  let start
  return {
    onTouchStart(e) {
      start = e.touches.length === 1 ? e.touches[0] : null
    },
    onTouchEnd(e) {
      if (!start) return
      const end = e.changedTouches[0]
      const dx = end.clientX - start.clientX
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.4) {
        dx < 0 ? onNext() : onPrevious()
      }
    }
  }
}

export function Arrows({ change }) {
  const t = useText()
  return <div className="arrows">
    <button className="round" onClick={() => change(-1)} aria-label={t('Prapa', 'Previous')}><ArrowLeft /></button>
    <button className="round" onClick={() => change(1)} aria-label={t('Para', 'Next')}><ArrowRight /></button>
  </div>
}

export function Action({ children, className = '', icon, ...props }) {
  const Tag = props.href ? 'a' : 'button'
  return <Tag className={'action ' + className} {...props}>{children}{icon || <ArrowUpRight size={19} />}</Tag>
}

// Keep the old shot behind the new one until the new file is decoded.
export function Photo({ src, alt, eager = false, className = '', onLoad }) {
  const [shot, setShot] = useState({ src })
  useEffect(() => {
    if (src === shot.src) return
    let live = true
    const next = new Image()
    next.src = image(src)
    next.decode().then(() => {
      if (live) setShot({ src, previous: matchMedia('(prefers-reduced-motion: reduce)').matches ? null : shot.src })
    }).catch(() => { if (live) setShot({ src }) })
    return () => { live = false }
  }, [src, shot.src])
  return <span className={'photo ' + className}>
    <img src={image(shot.src)} alt={alt} loading={eager ? 'eager' : 'lazy'} draggable={false} onLoad={onLoad} />
    {shot.previous && <img key={shot.previous} className="outgoing" alt="" draggable={false}
      src={image(shot.previous)} onAnimationEnd={() => setShot({ src: shot.src })}/>}
  </span>
}

export function Swatches({ product, active, select, compact = false }) {
  const t = useText()
  if (!product.finishes.length) return null
  return <div className={'swatches' + (compact ? ' compact' : '')}
    role="group" aria-label={product.title + ' · ' + t('Ngjyrat', 'Finishes')}>
    {product.finishes.map(({ key, name, hex }, i) =>
      <button key={key} aria-pressed={i === active} aria-label={name} title={name}
        onClick={() => select(i)} style={{ '--color': hex }}><span /></button>)}
  </div>
}

export function Modal({ children, close, title, className, onKeyDown }) {
  const t = useText()
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { el.close(); document.body.style.overflow = overflow }
  }, [])
  return <dialog className={className} ref={dialog} aria-label={title}
    onCancel={e => { e.preventDefault(); close() }} onKeyDown={onKeyDown}
    onClick={e => { if (e.target === dialog.current) close() }}>
    <div className="dialog-inside">
      <button className="round close" aria-label={t('Mbyll', 'Close')} onClick={close}><X /></button>
      {children}
    </div>
  </dialog>
}
