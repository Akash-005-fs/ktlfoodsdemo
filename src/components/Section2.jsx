import React from 'react'
import '../styles/section2.css'
import heroBg from '../assets/h22.png'

function Section2() {
  return (
    <div className='sec2main'>
      <img src={heroBg} alt='Quality guaranteed background' className='bg-image' />
      <div className='overlay' />
      <div className='content'>
        <p className='tag'>Our Promise</p>
        <h1>Where quality cuts matter -from farm to your plate</h1>
        <button className='cta-btn'>Learn More</button>
      </div>
    </div>
  )
}

export default Section2