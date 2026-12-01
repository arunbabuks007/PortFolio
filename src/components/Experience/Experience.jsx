import React from 'react';
import './Experience.css';
import { experienceEntries } from '../../data/profile';

const Experience = () => {
  return (
    <div className="experience" id="Exp&Projects">
      <div className="experience-title m-5">
        <h1 className="text-white">Professional Experience & Projects</h1>

        <div className="title-underline"></div>
      </div>
      <div className="experience-section">
        <div className="experience-intro text-white">
  <p>
   I’m a <strong>Software Engineer</strong> building full-stack and real-time
applications using <strong>Java, Spring Boot, React</strong>, and currently
working with <strong>Node.js, Redux Toolkit, PostgreSQL, Redis, MQTT and WebSockets</strong>, and
<strong>DigitalOcean</strong>.

  </p>
  <p>
  I’ve published <strong>Google Chrome Extensions</strong> on the Chrome Web Store,
gaining hands-on experience with production releases, user feedback,
and browser extension APIs.

</p>

</div>

        <div className="experience-chatbots">
          {experienceEntries.map((project, index) => (
            <div key={index} className="chatbot-card">
              <div className="chatbot-details p-2 text-center">
                <h3 className="bot-title">{project.title}</h3>
                <p className="text-white"><strong>Technologies:</strong> {project.technologies}</p>
                {project.description.map((line, idx) => (
                  <p key={idx} className="text-white">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;