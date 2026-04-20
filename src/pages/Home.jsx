import React from 'react'
import '../styles/home.css'
import Landsection from '../components/Landsection' 
import Section1 from '../components/section1'
import Section2 from '../components/Section2'
import Section3 from '../components/Section3'
import Section4 from '../components/Section4'

function Home() {
  return (
    <div className='mainwrapper'>
    
  
  <Landsection/>
  <Section1/>
   
  <Section2/>
   <Section3/> 
  
    <Section4/>
  
    </div>
  )
}

export default Home