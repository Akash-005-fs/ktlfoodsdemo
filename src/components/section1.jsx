import React, { useRef, useState } from 'react'
import '../styles/section1.css'

import p1 from '../assets/tigershrimps.png'
import p2 from '../assets/cleanedsquid.png'
import p3 from '../assets/freshcrabs.png'
import p4 from '../assets/wholefish.png'
import p5 from '../assets/fishsteaks.png'
import p6 from '../assets/premiumfishes.png'
import p7 from '../assets/countrymutton.png'
import p8 from '../assets/rottiandchips.png'

const products = [
  { img: p1, name: 'Tiger Shrimps',          tags: ['Fresh', 'Cleaned'] },
  { img: p2, name: 'Cleaned Squid',           tags: ['Ready to Cook'] },
  { img: p3, name: 'Fresh Crabs',             tags: ['Live', 'Cleaned'] },
  { img: p4, name: 'Whole Fish',              tags: ['Fresh', 'Daily Catch'] },
  { img: p5, name: 'Fish Steaks',             tags: ['Sliced', 'Ready to Cook'] },
  { img: p6, name: 'Premium Fish',            tags: ['Order Only'] },
  { img: p7, name: 'Fresh Country Mutton',    tags: ['Farm Fresh', 'Cleaned'] },
  { img: p8, name: 'Rotti & Chips',           tags: ['Shop'] },
]

function Section1() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd,   setAtEnd]   = useState(false)

  const SCROLL_AMT = 320

  const checkBounds = () => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  const scrollLeft = () => {
    trackRef.current?.scrollBy({ left: -SCROLL_AMT, behavior: 'smooth' })
    setTimeout(checkBounds, 350)
  }

  const scrollRight = () => {
    trackRef.current?.scrollBy({ left: SCROLL_AMT, behavior: 'smooth' })
    setTimeout(checkBounds, 350)
  }

  return (
    <div className='sec1main'>

      <div className='sec1-header'>
        <h2 className='sec1-title'>Our Products</h2>
        <div className='sec1-arrows'>
          <button className='arrow-btn' onClick={scrollLeft}  disabled={atStart} aria-label="Scroll left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className='arrow-btn' onClick={scrollRight} disabled={atEnd}   aria-label="Scroll right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>

      <div className='sec1-track' ref={trackRef} onScroll={checkBounds}>
        {products.map((p, i) => (
          <div className='prod-card' key={i}>
            <div className='prod-img-wrap'>
              <img src={p.img} alt={p.name} className='prod-img' />
            </div>
            <p className='prod-name'>{p.name}</p>
            <div className='prod-tags'>
              {p.tags.map((t, j) => (
                <span className='prod-tag' key={j}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Section1