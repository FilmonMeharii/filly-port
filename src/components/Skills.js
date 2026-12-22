import React, { useEffect, useRef } from 'react';
import '../CSS/Skills.css';

export default function Skills() {
  const sectionRef = useRef(null);

  // Map skills to their most relevant project IDs
  const skillProjectMap = {
    // Identity & Access Management
    'Keycloak': [5],
    'LDAP': [5],
    'IAM': [5, 15, 25],
    'Authentication': [5],
    'OTP': [5],
    // Systems & Infrastructure
    'Linux': [20, 25],
    'RHEL': [20],
    'System Administration': [20, 25],
    // Automation & Configuration
    'Ansible': [20],
    'AWX': [20],
    'Kerberos': [5],
    // Development & Version Control
    'Git': [3, 5, 15, 24],
    'GitLab': [3, 5, 15, 24],
    'GitHub': [3, 5, 15, 24],
    'REST APIs': [3, 5, 9],
    'SQL': [3, 22],
    // Cybersecurity & Cloud
    'Cloud Security': [5, 25],
    'Azure IAM / Identity & Access Management': [5, 15, 25],
    'Microsoft Entra ID': [5],
    'RBAC': [5, 15],
    'MFA': [5, 15],
    'Wazuh': [24],
    'Elastic': [24],
    'Nessus': [15],
    'Docker': [24],
    'SMAX': [20],
    'VS Code': [3, 9, 23],
    'FortiGate / Fortinet': [15],
    'Splunk': [5, 15],
    'OpenVAS': [15],
    'Tenable': [15],
    'Proxmox': [20],
    'nftables': [20],
    'Fail2Ban': [20],
    'Vulnerability scanning': [15],
    'System hardening': [20, 25],
    'Network defense': [15, 20, 25],
    // Software & AI
    'Python': [11, 13, 22],
    'C++': [8],
    'Java': [23],
    'Kotlin': [21],
    'Swift': [4, 26, 27],
    'AI': [11, 13],
    'Machine Learning': [11],
    'JavaScript': [9],
    'React': [9],
    'Node.js': [3, 9],
    'React Native': [3],
    'Deep Learning (PyTorch)': [13],
    'Data Fusion': [13],
  };

  const handleSkillClick = (skill) => {
    const projectIds = skillProjectMap[skill];
    if (projectIds && projectIds.length > 0) {
      // Notify Projects section which project IDs should be focused.
      window.dispatchEvent(
        new CustomEvent('skill-project-focus', {
          detail: { skill, projectIds }
        })
      );

      // Scroll to projects section
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className="container skills-container">
        <h2>Skills</h2>
        <div className="skills-grid description-top-mode">
          <div className="skills-unified card">
            <aside className="description-box skills-terminal description-top">
              <div className="skills-terminal-header">
                <div className="skills-terminal-buttons">
                  <span className="skills-terminal-button close"></span>
                  <span className="skills-terminal-button minimize"></span>
                  <span className="skills-terminal-button expand"></span>
                </div>
                <div className="skills-terminal-title">skills.sh</div>
              </div>
              <div className="skills-terminal-body">
                <div className="skills-terminal-line">
                  <span className="skills-terminal-prompt">$</span> about-my-skills
                </div>
                <p className="skills-terminal-output">
                  My technical skill set spans identity and access management, Linux infrastructure, automation, software development, and cybersecurity, supported by academic projects and ongoing professional development.
                </p>
                <div className="skills-terminal-line">
                  <span className="skills-terminal-prompt">$</span> current-learning
                </div>
                <p className="skills-terminal-output">Linux administration, Ansible automation, identity infrastructure, and secure system operations.</p>
                <div className="skills-terminal-line">
                  <span className="skills-terminal-prompt">$</span> <span className="skills-terminal-cursor">_</span>
                </div>
                <p className="skills-terminal-tip">Tip: Click any skill chip to jump directly to the project(s) that demonstrate that skill.</p>
              </div>
            </aside>

            <div className="skills-panels">
              <div className="skills-card">
                <h3>Identity &amp; Access Management</h3>
                <div className="chips">
                  <span className="chip" onClick={() => handleSkillClick('Keycloak')}>Keycloak</span>
                  <span className="chip" onClick={() => handleSkillClick('LDAP')}>LDAP</span>
                  <span className="chip" onClick={() => handleSkillClick('IAM')}>IAM</span>
                  <span className="chip" onClick={() => handleSkillClick('Authentication')}>Authentication</span>
                  <span className="chip" onClick={() => handleSkillClick('OTP')}>OTP</span>
                </div>
              </div>

              <div className="skills-card">
                <h3>Systems &amp; Infrastructure</h3>
                <div className="chips">
                  <span className="chip" onClick={() => handleSkillClick('Linux')}>Linux</span>
                  <span className="chip" onClick={() => handleSkillClick('RHEL')}>RHEL</span>
                  <span className="chip" onClick={() => handleSkillClick('System Administration')}>System Administration</span>
                  <span className="chip" onClick={() => handleSkillClick('Docker')}>Docker</span>
                  <span className="chip" onClick={() => handleSkillClick('SMAX')}>SMAX</span>
                  <span className="chip" onClick={() => handleSkillClick('VS Code')}>VS Code</span>
                </div>
              </div>

              <div className="skills-card">
                <h3>Automation &amp; Configuration</h3>
                <div className="chips">
                  <span className="chip" onClick={() => handleSkillClick('Ansible')}>Ansible</span>
                  <span className="chip" onClick={() => handleSkillClick('AWX')}>AWX</span>
                  <span className="chip" onClick={() => handleSkillClick('Kerberos')}>Kerberos</span>
                </div>
              </div>

              <div className="skills-card">
                <h3>Development &amp; Version Control</h3>
                <div className="chips">
                  <span className="chip" onClick={() => handleSkillClick('Git')}>Git</span>
                  <span className="chip" onClick={() => handleSkillClick('GitLab')}>GitLab</span>
                  <span className="chip" onClick={() => handleSkillClick('GitHub')}>GitHub</span>
                  <span className="chip" onClick={() => handleSkillClick('Node.js')}>Node.js</span>
                  <span className="chip" onClick={() => handleSkillClick('REST APIs')}>REST APIs</span>
                  <span className="chip" onClick={() => handleSkillClick('SQL')}>SQL</span>
                </div>
              </div>

              <div className="skills-card">
                <h3>Cybersecurity &amp; Cloud</h3>
                <div className="chips">
                  <span className="chip" onClick={() => handleSkillClick('Microsoft Entra ID')}>Microsoft Entra ID</span>
                  <span className="chip" onClick={() => handleSkillClick('Azure IAM / Identity & Access Management')}>Azure IAM</span>
                  <span className="chip" onClick={() => handleSkillClick('RBAC')}>RBAC</span>
                  <span className="chip" onClick={() => handleSkillClick('MFA')}>MFA</span>
                  <span className="chip" onClick={() => handleSkillClick('Wazuh')}>Wazuh</span>
                  <span className="chip" onClick={() => handleSkillClick('Elastic')}>Elastic</span>
                  <span className="chip" onClick={() => handleSkillClick('OpenVAS')}>OpenVAS</span>
                  <span className="chip" onClick={() => handleSkillClick('Nessus')}>Nessus</span>
                  <span className="chip" onClick={() => handleSkillClick('Network defense')}>Network Security</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 