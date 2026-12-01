import ProtectedPortrait from '../ProtectedPortrait.jsx';
import React from 'react';
import './About.css';
import profile_img from '../../assets/AboutImg.png';

const About = () => {
  return (
    <div className='about' id='about'>
      <div className='about-title m-5' data-aos="fade-up">
        <h1>About Me</h1>
      </div>

      <div className='about-section d-flex'>
        <div className='about-left' data-aos="fade-right">
          <ProtectedPortrait src={profile_img} label="Arun Babu K S"
            style={{
              width: '270px',
            }}
          />
        </div>

        <div className='about-right mx-4' data-aos="fade-left">
          <div className="about-para">
            <p>
              I’m a Software Engineer at Daacoworks Technologies (October 2025–present),
              working on the Tamidas IoT &amp; SCADA platform. My work spans Node.js APIs,
              React interfaces with Redux Toolkit, PostgreSQL, Redis, MQTT and WebSockets,
              alongside Java Spring Boot microservices and DigitalOcean Spaces integration.
            </p>

            <p>
              Previously, I interned at Meganar Technologies (January–June 2025), building
              AI chat applications with React, Spring Boot, PostgreSQL and Gemini, plus
              a PHP/MySQL e-commerce application. I also build Freely, VerBI, EditHero
              and Chrome extensions, with deployment experience across Render, Netlify,
              Vercel, GCP and AWS EC2.
            </p>
            <p>
              My toolkit also includes TypeScript, Express, Hibernate, MongoDB, Bootstrap,
              Tailwind CSS, Git, GitHub, Postman, Linux, Docker, Chrome Extension APIs,
              Adobe CEP/UXP, ExtendScript, Razorpay, Gemini and OpenAI APIs. I work with
              REST APIs, authentication, code reviews, Agile delivery and production troubleshooting.
              Additional exposure includes GraphQL, Kubernetes and broader AWS services.
            </p>
            <p>
              Education: completed a master’s degree in Computer Engineering at KLN College
              of Engineering and a bachelor’s degree in Computer Engineering at Yadava College.
              Languages: Tamil (fluent) and English (intermediate).
            </p>
          </div>

        </div>
      </div>

      <div className='about-skills col-8' data-aos="fade-up" data-aos-delay="100">
        <div className='col-6 col-sm-6'>
          <div className='about-skill' data-aos="fade-right" data-aos-delay="200"><p>HTML & CSS <hr style={{ width: "80%" }} /></p></div>
          <div className='about-skill' data-aos="fade-right" data-aos-delay="300"><p>REACT.JS <hr style={{ width: "50%" }} /></p></div>
          <div className='about-skill' data-aos="fade-right" data-aos-delay="400"><p>JAVASCRIPT <hr style={{ width: "60%" }} /></p></div>
          <div className='about-skill' data-aos="fade-right" data-aos-delay="500"><p>JAVA <hr style={{ width: "90%" }} /></p></div><br /><br />
        </div>
        <div className='col-6 col-sm-6'>
          <div className='about-skill' data-aos="fade-left" data-aos-delay="200"><p>SPRING BOOT <hr style={{ width: "80%" }} /></p></div>
          <div className='about-skill' data-aos="fade-left" data-aos-delay="300"><p>POSTGRESQL <hr style={{ width: "90%" }} /></p></div>
          <div className='about-skill' data-aos="fade-left" data-aos-delay="400"><p>PHP <hr style={{ width: "90%" }} /></p></div>
          <div className='about-skill' data-aos="fade-left" data-aos-delay="500"><p>MYSQL <hr style={{ width: "90%" }} /></p></div>
        </div>
      </div>

      <div className='about-achievements' data-aos="fade-up" data-aos-delay="600">
        <div className='about-achievement' data-aos="zoom-in" data-aos-delay="700">
          <h3>1+</h3>
<p>YEARS OF EXPERIENCE</p>


        </div>
        <hr />
        <div className='about-achievement' data-aos="zoom-in" data-aos-delay="800">
<h1>6+</h1>
<p>REAL-WORLD PROJECTS</p>

        </div>
        <hr />
        <div className='about-achievement' data-aos="zoom-in" data-aos-delay="900">
        <h1>6+</h1>
<p>PRODUCTION DEPLOYMENTS</p>

        </div>
      </div>
    </div>
  );
};

export default About;