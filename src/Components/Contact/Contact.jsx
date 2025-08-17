import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mmail_icon from '../../assets/msg.png'
import phone_icon from '../../assets/p1.png'
import loaction_icon from '../../assets/map1.png'
import arrow_icon from '../../assets/white-arrow.png'

const Contact = () => {
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send Message <img src={msg_icon}/></h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, dignissimos. Temporibus quidem doloribus, assumenda optio aperiam accusamus quasi porro minima!</p>
        <ul>
          <li> <img src={mmail_icon} alt="" srcset="" /> 99323020911</li>
          <li> <img src={phone_icon} alt="" srcset="" /> Edu123@gmail.com </li>
          <li> <img src={loaction_icon} alt="" srcset="" />99 Marvise oppsit 620017 Trichy city </li>
         
        </ul>
      </div>
      <div className="contact-col">
        <form >
          <label >Your Name</label>
          <input type="text" name='name' placeholder='Enter yor name' required />
          <label htmlFor="">Phone Number</label>
          <input type="tel" name='phone' placeholder='Enter your mobile number' required />
          <label htmlFor="">Message</label>
          <textarea name="meassage"  rows='6' placeholder='Write your message' required></textarea>
          <button type='submit' className='btn dark-btn'>Submit <img src={msg_icon} alt="" srcset="" /> </button>
        </form>
        <span></span>
      </div>
        
      
    </div>
  )
}

export default Contact
