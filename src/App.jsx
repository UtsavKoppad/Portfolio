import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className={theme} data-theme={theme}>
      <header className="navbar">
        <div className="logo">UK.</div>
        <nav className="nav">
          <a href="#projects">PROJECTS</a>
          <a href="#skills">SKILLS</a>
          <a href="#contact">CONTACTS</a>
          <button className="theme-btn" onClick={toggleTheme}>{theme === 'dark' ? '🌙' : '☀️'}</button>
        </nav>
      </header>

      <section className="hero">
        <h1>Hi, I’m <span>Utsav Koppad</span></h1>
        <h2>A Full-Stack Web Developer building scalable, modern web applications.</h2>

        <p>
  I’m a Full-Stack Web Developer with a strong focus on building end-to-end web
  applications that are fast, secure, and user-friendly. I work across the entire
  stack — from crafting responsive front-end interfaces to designing efficient
  back-end systems and APIs. I enjoy solving real-world problems through clean code,
  thoughtful architecture, and continuous learning.
</p>

        <div className="actions">
          <a href="https://drive.google.com/drive/folders/17-E2o1dVs34ajLZFLpIVnFqBA_2EhGNN" target='_blank'><img src="/src/assets/resume (1).png" alt="Resume" style={{width: '50px', height: '50px', marginRight: '10px'}} /></a>
          <a href="https://github.com/UtsavKoppad" target='_blank'><img src="/src/assets/github.png" alt="GitHub" style={{width: '30px', height: '30px', marginRight: '10px'}} /></a>
          <a href="https://linkedin.com/in/utsav-koppad" target='_blank'><img src="/src/assets/linkedin.png" alt="LinkedIn" style={{width: '30px', height: '30px', marginRight: '10px'}} /></a>
          <a href="mailto:utsavkoppad@gmail.com?" target='_blank'><img src="/src/assets/email.png" alt="Email" style={{width: '30px', height: '30px', marginRight: '10px'}} /></a>
           <a href="https://www.instagram.com/celebration__009?igsh=bnVqc2tsMzY1MDVi" target='_blank'><img src="/src/assets/instagram.png" alt="insta" style={{width: '30px', height: '30px', marginRight: '10px'}} /></a>
        </div>
      </section>

      <section id="skills" className="skills">
        <h3>SKILLS</h3>
        <div className="skills-list">
        <div className="skill"><img src="/src/assets/html.png" alt="html" style={{width: '80px', height: '80px', marginRight:'center'}} /><p>HTML</p></div>
        <div className="skill"><img src="/src/assets/css-file.png" alt="css" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>CSS</p></div>
        <div className="skill"><img src="/src/assets/js.png" alt="js" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>JavaScript</p></div>
        <div className="skill"><img src="/src/assets/hibernate.png" alt="hibernet" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Hibernate</p></div>
        <div className="skill"><img src="/src/assets/springboot.png" alt="springboot" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Spring Boot</p></div>
        <div className="skill"><img src="/src/assets/atom.png" alt="react" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>React</p></div>
        <div className="skill"><img src="/src/assets/java.png" alt="java" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Java</p></div>
        <div className="skill"><img src="/src/assets/python.png" alt="python" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Python</p></div>
        <div className="skill"><img src="/src/assets/git.png" alt="git" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Git & GitHub</p></div>
        <div className="skill"><img src="/src/assets/nodejs.png" alt="nodejs" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>Node.js</p></div>
         <div className="skill"><img src="/src/assets/database.png" alt="data" style={{width: '80px', height: '80px', marginRight: 'center'}} /><p>SQL</p></div>
        </div>
      </section>

      <section id="projects" className="projects">
        <h3>PROJECTS</h3>

        <div className="project-grid">
          <div className="project-card">
            <img src="/src/assets/studentms.jpg" alt="Student Management System" className="project-image" />
            <h4>Student Management System</h4>
            <p><b>Used:</b> MySQL, JavaScript, HTML, CSS </p>
            <p><b>Description:</b> Developed a web-based Student Management System to streamline student information
management. The system allows for efficient adding, editing, viewing, and deleting of student details and
academic records. Key. </p>
          </div>
          <div className="project-card">
            <img src="/src/assets/airesume.webp" alt="Resume Based AI Interview System" className="project-image" />
            <h4>Resume Based AI Interview System.</h4>
           <p><b>Used:</b> Python, Flask, HTML, CSS, JavaScript, Speech Recognition, Cohere API, AI/NLP </p>
            <p><b>Description:</b>Developed an AI-driven web application that analyses uploaded resumes to generate
personalized technical interview questions using AI.</p>
          </div>
             <div className="project-card">
            <img src="/src/assets/ecommerce.jpg" alt="E-Commerce Website" className="project-image" />
            <h4>E-Commerce Website.</h4>
           <p><b>Used:</b> MySQL, JavaScript, HTML, CSS,SpringBoot,Hibernate,JDBC ,JEE, JSP </p>
            <p><b>Description:</b>Developed a dynamic and user-friendly E-Commerce website that enables users to browse products, manage shopping carts, and place orders online. The system streamlines product management and order processing while providing a seamless shopping experience.</p>
          </div>
        </div>
      </section>
      </div>
  )
}

export default App
