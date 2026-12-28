import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './base.css'
import Hero, { Header, Footer } from './Hero'
import { Services, About } from './Studio'
import { Comparison, Works } from './Works'
import Calculator from './Calculator'
import Booking from './Booking'
import { initialSelection } from './pricing'

function App() {
  const [selection, setSelection] = useState(initialSelection)
  useEffect(() => {
    // Support opening a built page directly at a section.
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: 'instant'})
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(({target,isIntersecting}) => {
        if (isIntersecting) {
          target.classList.add('revealed')
          reveal.unobserve(target)
        }
      })
    }, { rootMargin: '0px 0px -3% 0px' })
    document.querySelectorAll('.section-title, [data-photo], .about-layout li').forEach(el => reveal.observe(el))
    return () => reveal.disconnect()
  }, [])

  function showBooking() {
    if (location.hash !== '#contacts') location.hash = 'contacts'
    else document.getElementById('contacts')?.scrollIntoView()
  }

  return <>
    <Header />
    <main>
      <Hero />
      <Services onChoose={id => setSelection(prev => ({ ...prev, services: [id] }))} />
      <Comparison />
      <Works />
      <Calculator selection={selection} onChange={setSelection} onBook={showBooking} />
      <About />
      <Booking selection={selection} onChange={setSelection} />
    </main>
    <Footer/>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
