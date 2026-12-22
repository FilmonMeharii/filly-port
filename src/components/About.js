import React, { useEffect, useRef } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import '../CSS/About.css';
import CV from '../assets/CV Generally.pdf';
import Cert from '../assets/CyberOps_Associate_certificate.pdf';

const About = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  return (
    <div id="about" className="section about" ref={sectionRef}>
      <div className='container'>
        <h2>About Me</h2>
        <div className="terminal card">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-button close"></span>
              <span className="terminal-button minimize"></span>
              <span className="terminal-button expand"></span>
            </div>
            <div className="terminal-title">profile.sh</div>
          </div>
          <div className="terminal-body">
              <div className="line">
                <span className="prompt">$</span> whoami
              </div>
              <div className="line output">
                I'm a System Administrator at SMHI, working within IT Production and Infrastructure. I hold a Bachelor's degree in Software Engineering from Jönköping University and a Master's degree in Cybersecurity from University West. My academic background and professional interests focus on identity and access management (IAM), IT infrastructure, Linux systems, automation, and cybersecurity.
              </div>

              <div className="line">
                <span className="prompt">$</span> focus
              </div>
              <div className="line output">
                My current focus is on system administration, identity infrastructure, authentication, access management, and secure IT operations. I'm particularly interested in understanding how identity services and infrastructure systems work together to provide secure and reliable IT environments.
              </div>

              <div className="line">
                <span className="prompt">$</span> projects
              </div>
              <div className="line output">
                My project experience includes Azure IAM with Entra ID and OAuth2 SSO, SIEM log analysis using Wazuh and Elastic, an ICS security lab with OpenPLC and Modbus/TCP, vulnerability assessments using OpenVAS and Nessus, and full-stack applications built with Node.js and REST APIs.
              </div>

              <div className="line">
                <span className="prompt">$</span> interests
              </div>
              <div className="line output">
                IAM • IT Infrastructure • Linux • System Administration • Cybersecurity • Automation • Cloud Security • SIEM / SOC • DevSecOps
              </div>

              <div className="line">
                <span className="prompt">$</span> <span className="cursor">_</span>
              </div>

              <div className="terminal-actions">
                <a href={CV} target="_blank" rel="noopener noreferrer" className="btn" aria-label="Download CV in PDF format">View CV</a>
                <a href={Cert} target="_blank" rel="noopener noreferrer" className="btn" aria-label="View CyberOps Associate certificate in PDF">View Certificate</a>
                <Link smooth to="#skills" className="btn" aria-label="View full skills section">View Skills</Link>
                <Link smooth to="#projects" className="btn" aria-label="View projects section">View Projects</Link>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
}

export default About;