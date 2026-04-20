import React from 'react'
import '../styles/section3.css'

const items = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6c0 0-1.5-2-6-2S6 6 6 6v3c0 3.5 2.5 6.5 6 7.5C15.5 15.5 18 12.5 18 9V6z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    heading: 'We guarantee everything we sell.',
    link: 'Our Quality Promise',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    heading: 'Farm fresh. Daily sourced.',
    link: 'How We Source',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 5v3h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    heading: 'We deliver fresh to your door.',
    link: 'Delivery Info',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    heading: 'Cleaned and cut with care.',
    link: 'Our Process',
  },
]

function Section3() {
  return (
    <div className='sec3main'>
      <div className='sec3-grid'>
        {items.map((item, i) => (
          <div className='sec3-item' key={i}>
            <div className='sec3-icon'>{item.icon}</div>
            <h3 className='sec3-heading'>{item.heading}</h3>
            <a href='#' className='sec3-link'>{item.link}</a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Section3