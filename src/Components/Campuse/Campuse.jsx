import React from 'react'
import './Campuse.css'
import g1 from '../../assets/opening-face.jpg'
import g2 from '../../assets/library.jpg'
import g3 from '../../assets/football.jpg'
import g4 from '../../assets/catten.jpg'
import g5 from '../../assets/hostal.jpg'
import arow from '../../assets/white-arrow.png'

const Campuse = () => {
  return (
    <div className='Campuse'>
        <div className="galary">
            <img src={g1}  />
            <img src={g2}  />
            <img src={g5}  />
            <img src={g4}  />
        </div>
        <button className='btn dark-btn'>See more here <img src={arow} alt="" srcset="" /></button>
      
    </div>
  )
}

export default Campuse
