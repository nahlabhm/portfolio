import React from 'react'
import linkedinLogo from '../../assets/icons8-linkedin.svg';
import githubLogo from '../../assets/icons8-github.svg';
import gmailLogo from '../../assets/icons8-gmail .svg';
import localLogo from '../../assets/icons8-location-64.png';
import phoneLogo from '../../assets/icons8-phone-64.png';
import profileLogo from '../../assets/profile-photo.png';
import "./Hero.css"
const Hero = () => {
  return (
    <section className='hero-container' id='home'>
      <div className='hero-content'>
      <span className='subtitle'>computer engineer · fullstack & Odoo ERP developer</span>
        <h1 className='title'><span>Hello i'm</span> Nahla ben haj mabrouk</h1>
        <p>Computer engineer with almost 3 years of experience in fullstack web development and ERP solutions. Specialised in developing, customising, migrating and integrating Odoo modules (v13, 16, 18, 19, 20) with Python and XML, and in building web and e-commerce applications. Open to relocation within the European Union.</p>
        <a href="https://github.com/nahlabhm" className='tech-icon'>
        <img src={githubLogo} alt="GitHub Logo" />
        </a>
        <a href="https://www.linkedin.com/in/nahla-ben-haj-mabrouk-898080286/" className='tech-icon'>
         <img src={linkedinLogo} alt="LinkedIn Logo" />
         </a>
          <a href="mailto:nahlabenhajmabrouk@gmail.com" className='tech-icon'>
       <img src={gmailLogo} alt="Gmail Logo" />
          </a>
          <a href="https://maps.google.com/?q=Sidi+Ameur,+Monastir,+Tunisia" className='tech-icon'>
           <img src={localLogo} alt="Gmail Logo" />
           </a>
           <a href="tel:+21650932315" className='tech-icon'>
             <img src={phoneLogo} alt="Phone Logo" />
           </a>

         </div>

      <div className="hero-img">
        <div>
        <img src={profileLogo} alt="Nahla Ben Haj Mabrouk" />
        </div>
       </div>
    </section>
  )
}

export default Hero
