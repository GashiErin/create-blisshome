import React, { useEffect, useState, useMemo, useCallback } from 'react'
import { createRoot } from 'react-dom/client'
import { catalog } from './catalog'
import { Language } from './ui'
import { Header, Hero } from './Hero'
import { Catalog, Collections, ProductModal } from './Products'
import { Projects, About, Contact } from './Studio'
import '@fontsource-variable/epilogue'
import '@fontsource/poppins/latin-400.css'
import './style.css'

function route() {
  const [,id,position] = /^#produkt\/([a-z0-9-]+)\/(\d+)$/.exec(location.hash) || []
  return { id, index: Number(position) || 0 }
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('bliss-lang') === 'en' ? 'en' : 'sq')
  const t = useCallback((sq, en) => language === 'sq' ? sq : en, [language])
  const {items, categories} = useMemo(() => catalog(t), [t])
  const [filter, setFilter] = useState('all')
  const [detail, setDetail] = useState(route)
  const selected = items.find(item => item.id === detail.id)

  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('bliss-lang', language)
    document.title = 'Bliss Home Furniture — ' + t('Mobilje dhe dyer sipas masës', 'Made-to-measure furniture and doors')
  }, [language, t])

  useEffect(() => {
    const sync = () => setDetail(route())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function browse(category) {
    setFilter(category)
    requestAnimationFrame(() => {
      history.replaceState(null, '', '#produktet')
      document.getElementById('produktet').scrollIntoView()
    })
  }

  function show(product, index = 0) {
    const url = '#produkt/' + product.id + '/' + index
    if (selected) history.replaceState(history.state, '', url)
    else history.pushState({ modal: true }, '', url)
    setDetail({ id: product.id, index })
  }

  function closeProduct() {
    if (history.state?.modal) history.back()
    else {
      history.replaceState(null, '', location.pathname + location.search)
      setDetail({})
    }
  }

  return <Language.Provider value={t}>
    <Header {...{categories, language, setLanguage, browse}}/>
    <main>
      <Hero items={items} openProduct={show}/>
      <Collections {...{items, categories, browse}} openProduct={show}/>
      <Catalog {...{items, categories, filter, setFilter}} openProduct={show}/>
      <Projects />
      <About />
    </main>
    <Contact categories={categories} browse={browse}/>
    {selected && <ProductModal key={selected.id} product={selected} close={closeProduct}
      index={detail.index % selected.photos.length} setIndex={index => show(selected, index)}/>}
  </Language.Provider>
}

createRoot(document.getElementById('root')).render(<App/>)
