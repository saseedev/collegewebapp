import React, { useEffect, useState } from 'react'
import './Navbar.css'
import  dark_arrow from '../../assets/contact.png'
import { Link } from 'react-scroll';
import menu from '../../assets/menu-icon.png'

const Navbar = () => {

  const [sticky,setSticky]=useState(false);
     
  useEffect(()=>{
     window.addEventListener('scroll',()=>{
       window.scrollY>140 ? setSticky(true):setSticky(false)

     })
  },[])

  const [mobilemenu ,setmobilemenu]=useState(false)

  const toglemneu=()=>{
    mobilemenu? setmobilemenu(false):setmobilemenu(true)
  }

  return (
    <nav className={`container ${sticky?'dark-nav':''} `}>
        <h1 className='logo'>Sarro </h1>
        <ul className={mobilemenu?'':'hide-mobile-menu'}>
            <li> <Link to='hero' smooth={true} offset={0} duration={500}>Home</Link> </li>
            <li> <Link to='program' smooth={true} offset={-260} duration={500}>About</Link>  </li>
            <li>    <Link to='about' smooth={true} offset={-150} duration={500}>Facility</Link>  </li>
            <li>   <Link to='Testimonials' smooth={true} offset={-260} duration={500}>Testimonial</Link> </li>
            <li> <Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Countact  <img src={dark_arrow} /></Link></li>
        </ul>
        <img src={menu} alt="" srcset="" className='menu-icon' onClick={toglemneu} />

    </nav>
  )
}

export default Navbar
