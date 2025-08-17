import React from 'react'
import './Footer.css'

const Footer = () => {
    const year=new Date()
  return (
    <div className='footer'>
        <p>  &copy; {year.getFullYear()} All rights Reserved </p>
        <ul>
            <li>Tearm Condition</li>
            <li>privacy policy</li>
        </ul>
      
    </div>
  )
}

export default Footer
