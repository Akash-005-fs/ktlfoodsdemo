import React, { useState, useEffect } from 'react'
import "../styles/landsection.css"
import logo from "../assets/logo (5).png"
import heroVideo from "../assets/ea food.mp4";
import { Link } from 'react-router-dom';

const slides = [
  {
    tag: "Premium cuts",
    headline: "Farm-fresh meat,",
    sub: "straight to your table",
  },
  {
    tag: "Ocean to doorstep",
    headline: "Wild-caught seafood,",
    sub: "unmatched freshness",
  },
  {
    tag: "Daily harvest",
    headline: "Hand-selected. Quality",
    sub: "you can taste.",
  },
];

function Landsection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const [animClass, setAnimClass] = useState("slide-enter")

  const goTo = (index) => {
    if (index === current) return
    setAnimClass("slide-exit")
    setTimeout(() => {
      setCurrent(index)
      setAnimClass("slide-enter")
    }, 350)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (current + 1) % slides.length
      goTo(next)
    }, 3500)
    return () => clearInterval(timer)
  }, [current])

  return (
    <div className='landmain'>

      <nav className='navbar'>
        <div className='nav-logo'>
          <img src={logo} alt="Logo" className='logo-img' />
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
         <Link to="/products">Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <div className='nav-cart'>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className='cart-count'>3</span>
          </div>
        </div>

        <button className={`ham-btn ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span className='ham-bar'></span>
          <span className='ham-bar'></span>
        </button>
      </nav>

      <div className='hero'>

        <div className="herovideo">
          <video autoPlay muted loop playsInline>
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className='herooverlay'></div>

        <div className='herotexts'>
          <div className='textd'>

            {/* Slide content */}
            <div className={`slide-content ${animClass}`}>
              <span className="slide-tag">{slides[current].tag}</span>
              <h1 className="slide-headline">
                {slides[current].headline}
                <br />
                {slides[current].sub}
              </h1>
            </div>

            {/* Explore button */}
            <button className="explore-btn">Explore products</button>

            {/* Counter */}
       

          </div>
        </div>

      </div>

    </div>
  )
}

export default Landsection