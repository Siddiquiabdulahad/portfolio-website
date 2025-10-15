import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const sidebarRef = useRef(null);
  const navItemsRef = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'projects', 'skills', 'education', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }

      // If we're at the bottom of the page, set to contact
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll sidebar to active section
  useEffect(() => {
    const activeNavItem = navItemsRef.current[activeSection];
    const sidebar = sidebarRef.current;
    
    if (activeNavItem && sidebar) {
      const sidebarRect = sidebar.getBoundingClientRect();
      const activeRect = activeNavItem.getBoundingClientRect();
      
      // Check if active item is not visible in sidebar
      if (activeRect.top < sidebarRect.top || activeRect.bottom > sidebarRect.bottom) {
        activeNavItem.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }
  }, [activeSection]);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Enhanced Projects data
  const projects = [
    {
      title: "Proplix - Premium Real Estate Platform",
      description: "Designed and developed a fully-responsive premium real estate website showcasing luxury properties and commercial spaces. Implemented modern UI/UX principles with focus on user engagement and property discovery experience.",
      features: ["Property Search", "Authentication System", "Dynamic Content", "Responsive Design"],
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"]
    },
    {
      title: "Recipe Finder Application", 
      description: "Developed an interactive web application for discovering and exploring cooking recipes using TheMealDB API. Implemented real-time recipe search functionality with dynamic content rendering.",
      features: ["Real-time Search", "API Integration", "Modal Details", "Responsive UI"],
      technologies: ["HTML5", "CSS3", "JavaScript", "REST API"]
    }
  ];

  // Skills data
  const skills = {
    "Programming Languages": ["C", "C++", "JavaScript", "Java", "Python"],
    "Web Technologies": ["HTML5", "CSS3", "JavaScript", "REST APIs", "JSON"],
    "Frameworks & Libraries": ["ReactJS", "Bootstrap 5", "jQuery"],
    "Developer Tools": ["Git", "GitHub", "VS Code", "MySQL Workbench", "Chrome DevTools"],
    "Database": ["MySQL", "SQL", "Database Design"],
    "Other Skills": ["Problem Solving", "Data Structures", "OOP", "Agile Methodology"]
  };

  const navItems = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'experience', label: 'Experience', icon: '📈' },
    { id: 'contact', label: 'Get in Touch', icon: '📞' }
  ];

  return (
    <div className="App">
      {/* Sidebar */}
      <aside className="sidebar" ref={sidebarRef}>
        <div className="sidebar-content">
          <div className="profile-section">
            <div className="profile-image">
              <div className="image-placeholder">AS</div>
            </div>
            <h1>Abdul Ahad Siddiqui</h1>
            <h2>Aspiring Frontend Developer</h2>
            <p>Building digital experiences with modern technologies</p>
          </div>

          <nav className="sidebar-nav">
            <ul>
              {navItems.map(item => (
                <li key={item.id}>
                  <button 
                    ref={el => navItemsRef.current[item.id] = el}
                    className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sidebar-footer">
            <div className="contact-info">
              <p>📧 ahad1927265@gmail.com</p>
              <p>📱 +91 7841000782</p>
              <p>📍 Mumbai, Maharashtra</p>
            </div>
            <div className="social-links">
              <a href="https://github.com/Siddiquiabdulahad" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/ahadsiddiqui12" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* About Section */}
        <section id="about" className="content-section">
          <div className="section-header">
            <h2>About Me</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="about-grid">
              <div className="about-text">
                <h3>Hello! I'm Abdul Ahad Siddiqui 👋</h3>
                <p>
                  Passionate <strong>Frontend Developer</strong> with expertise in modern web technologies 
                  including <strong>HTML5, CSS3, JavaScript, and React</strong>. I specialize in building 
                  responsive, user-friendly web applications with focus on optimal user experience.
                </p>
                <p>
                  Currently expanding my technical stack with back-end development including 
                  <strong> Node.js, SQL, and database management</strong> to develop full-stack capabilities 
                  and create comprehensive web solutions.
                </p>
                <div className="highlights">
                  <div className="highlight-item">
                    <span>🚀</span>
                    <div>
                      <strong>Fast Learning</strong>
                      <p>Quick to adapt new technologies</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span>💡</span>
                    <div>
                      <strong>Problem Solver</strong>
                      <p>Creative solutions for complex issues</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span>🔧</span>
                    <div>
                      <strong>Modern Tech</strong>
                      <p>Up-to-date with latest trends</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="content-section">
          <div className="section-header">
            <h2>My Projects</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <div className="project-features">
                      {project.features.map((feature, i) => (
                        <span key={i} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="content-section">
          <div className="section-header">
            <h2>Technical Skills</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="skills-container">
              {Object.entries(skills).map(([category, skillList]) => (
                <div key={category} className="skill-category">
                  <h3>{category}</h3>
                  <div className="skills-grid">
                    {skillList.map((skill, index) => (
                      <div key={index} className="skill-item">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section - FIXED ORDER: Comes before Experience */}
        <section id="education" className="content-section">
          <div className="section-header">
            <h2>Education</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="education-card">
              <div className="edu-header">
                <h3>Bachelor of Science in Information Technology</h3>
                <span className="edu-period">2022 - 2025</span>
              </div>
              <div className="edu-details">
                <p className="institution">B.N.N College, Mumbai, Maharashtra</p>
                <p className="cgpa">Current CGPA: <strong>9.07/10</strong></p>
                <div className="edu-highlights">
                  <span>🎯 Focus on Web Technologies</span>
                  <span>💻 Programming Fundamentals</span>
                  <span>📊 Database Management</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section - FIXED ORDER: Comes after Education */}
        <section id="experience" className="content-section">
          <div className="section-header">
            <h2>Experience & Certifications</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="experience-grid">
              <div className="exp-card">
                <h3>Web Development Training</h3>
                <p className="exp-period">(Ongoing)</p>
                <p className="exp-company">IT Vedant & Online Platforms</p>
                <ul>
                  <li>Completed comprehensive training in full-stack web development</li>
                  <li>Hands-on experience with modern technologies and frameworks</li>
                  <li>Built multiple real-world projects</li>
                </ul>
              </div>
              
              <div className="exp-card">
                <h3>Certifications</h3>
                <div className="certifications">
                  <div className="cert-item">✅ Web Development Essentials</div>
                  <div className="cert-item">✅ JavaScript Essentials</div>
                  <div className="cert-item">✅ React Essentials</div>
                  <div className="cert-item">🚀 Java Full Stack (Ongoing)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="content-section">
          <div className="section-header">
            <h2>Get In Touch</h2>
            <div className="section-line"></div>
          </div>
          <div className="section-content">
            <div className="contact-grid">
              <div className="contact-info">
                <h3>Let's Work Together! 🚀</h3>
                <p>I'm always interested in new opportunities and collaborations. Feel free to reach out if you'd like to work together or just say hello!</p>
                
                <div className="contact-details">
                  <div className="contact-item">
                    <strong>Email:</strong>
                    <span>ahad1927265@gmail.com</span>
                  </div>
                  <div className="contact-item">
                    <strong>Phone:</strong>
                    <span>+91 7841000782</span>
                  </div>
                  <div className="contact-item">
                    <strong>Location:</strong>
                    <span>Mumbai, Maharashtra, India</span>
                  </div>
                  <div className="contact-item">
                    <strong>Availability:</strong>
                    <span>Open for Opportunities</span>
                  </div>
                </div>
              </div>
              
              <form className="contact-form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="main-footer">
          <div className="footer-content">
            <p>&copy; 2024 Abdul Ahad Siddiqui. All rights reserved.</p>
            <p>Built with ❤️ using React</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;