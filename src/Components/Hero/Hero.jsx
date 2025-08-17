import React from 'react'
import './Hero.css'
import  dark_arrow from '../../assets/contact.png'
import mmail_icon from '../../assets/msg.png'
import phone_icon from '../../assets/p1.png'
import loaction_icon from '../../assets/map1.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h2>EDU Eduction College</h2>
        <p> we are loving the college EDU Mangement<br /> at the palce meant our avilable in my college <br /> scolorship Granted to  you</p>
        <ul>
          <li> <img src={phone_icon} alt="" srcset="" /> 9933020911</li>
          <li> <img src={mmail_icon} alt="" srcset="" /> Edu123@gmail.com</li>
          <li> <img src={loaction_icon} alt="" srcset="" />99 Marvise oppsit 620017 Trichy city </li>
        </ul>
        <button className='btn'>Contact <img src={dark_arrow} /></button>
      </div>
      
    </div>
  )
}

export default Hero
