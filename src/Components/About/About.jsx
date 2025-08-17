import React from 'react'
import './About.css'
import about_img from '../../assets/clik.jpg'
import plat_icon from '../../assets/playv.png'

const About = () => {
  return (
    <div className='about'>
        <div className="ab-left">
            <img src={about_img}  className='ab-img'/>
            <img src={plat_icon}  className='play-icon'/>

        </div>
        <div className="ab-right">
            <h3>About College</h3>
             <h2>Environment Of College</h2>
             <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium iste et exercitationem doloribus quo placeat alias porro ipsum nihil beatae? Saepe architecto tempora labore sapiente fugit laborum deserunt debitis dolorem</p>
             <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium iste et exercitationem doloribus quo placeat alias porro ipsum nihil beatae? Saepe architecto tempora labore sapiente fugit laborum deserunt debitis dolorem</p>
            
        </div>
      
    </div>
  )
}

export default About
