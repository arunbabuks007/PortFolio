import ProtectedPortrait from '../ProtectedPortrait.jsx';
import React from 'react';
import './Hero.css';
import profile from '../../assets/profile.png';
import resume from '../../assets/resume.pdf';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div className='hero' id="home">
      <ProtectedPortrait src={profile} label="Portrait of Arun Babu K S"
        className="hero-profile-canvas"
        style={{
          width: '250px',
          height: '250px',
          borderRadius: '50%',
        }}
        data-aos="zoom-in"
        data-aos-delay="100"
      />

      <h1>
        <span>I'm Arun Babu K S</span>, a Software Engineer building full-stack and real-time applications
      </h1>

      <p>
        Software Engineer at Daacoworks Technologies, based in Madurai, India.
        I build enterprise IoT and SCADA applications with React, Node.js, Java, Spring Boot,
        PostgreSQL, Redis and MQTT, alongside AI products and browser extensions.
      </p>


      <div className='hero-action' data-aos="fade-up" data-aos-delay="400">
        <div className='hero-connect' data-aos="fade-right" data-aos-delay="500">
          <AnchorLink href="#Connect" className="connect-link">
            Let’s Connect
          </AnchorLink>

        </div>
        <div className='hero-resume' data-aos="fade-left" data-aos-delay="500">
          <a href={resume} download>My Resume</a>
        </div>
      </div>
    </div>
  );
};

export default Hero;