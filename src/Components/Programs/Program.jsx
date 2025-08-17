import React from 'react'
import './Program.css'
import program_1 from '../../assets/program1.jpg'
import program_2 from '../../assets/program4.jpg'
import program_3 from '../../assets/program3.jpg'
import program_icon_1 from '../../assets/program-icon-1.png'
import program_icon_2 from '../../assets/program-icon-2.png'
import program_icon_3 from '../../assets/program-icon-3.png'


const Program = () => {
  return (
    <div className='programs ' >
        <div className="program">
            <img src={program_1} alt="" srcset="" />
            <div className="caption">
                <img src={program_icon_1} alt="" srcset="" />
                <p>Graduation Degree</p>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <button className='btn'>View More</button>
            </div>
        </div>

        <div className="program">
            <img src={program_2} alt="" srcset="" />
            <div className="caption">
            <img src={program_icon_2} alt="" srcset="" />
            <h4>Post Graduation</h4>
            <p>Lorem ipsum dolor sit amet consectetur.</p>
             <button className='btn'>View More</button>
            </div>
         
        </div>

        <div className="program">
            <img src={program_3} alt="" srcset="" />
            <div className="caption">
            <img src={program_icon_3} alt="" srcset="" />
            <p>Master Degree</p>
            <p>Lorem ipsum dolor sit amet consectetur.</p>
            <button className='btn'>View More</button>
                </div>
            
        </div>
      
    </div>
  )
}

export default Program
