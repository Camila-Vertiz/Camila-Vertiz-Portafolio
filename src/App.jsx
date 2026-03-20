import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, MapPin, Phone, Linkedin, Globe, Code2, Database,
  Cloud, Terminal, Server, Wrench, ExternalLink, BookOpen, Award
} from 'lucide-react'
import './App.css'

const data = {
  en: {
    hero: {
      greeting: "Hello, I'm",
      role: "Software Engineer • Full-Stack Developer • Cloud Enthusiast",
      location: "Perú"
    },
    summary: "Software engineer with full-stack development experience and a strong backend focus, specialized in Node.js, REST APIs, microservices, and cloud platforms such as AWS and Azure. Experienced in integrating external services, processing and normalizing data, and developing scalable systems used in production environments while working under agile methodologies.",
    titles: {
      experience: "Professional Experience",
      skills: "Skills & Technologies",
      projects: "Personal Projects",
      education: "Education",
      certifications: "Certifications & Additional Training",
      leadership: "Leadership & Activities",
      viewProject: "View Project"
    },
    experience: [
      {
        role: "Full Stack Developer",
        company: "Growbiz",
        date: "February 2025 – Present",
        items: [
          "Implemented secure authentication using SAP tokens.",
          "Developed backend microservices using Node.js and AWS Lambda for large-volume file processing and downloads, optimizing costs and performance by 75%.",
          "Developed custom tiles in SAPUI5 / Fiori Launchpad, integrated with backend services in Java.",
          "Actively participated in cloud-based projects focused on security, scalability, and user experience.",
          "Worked under Scrum methodology with Git version control."
        ]
      },
      {
        role: "Junior Developer",
        company: "Rosett Company",
        date: "January 2023 – January 2025",
        items: [
          "Development of web and mobile applications using Angular, React, and Ionic.",
          "Construction of REST APIs with Spring Boot and PostgreSQL used in production systems.",
          "Real-time monitoring system for mobile units.",
          "Implementation of session-based security audits to improve system traceability.",
          "Integration of the Culqi payment gateway, improving enrollment efficiency by 100%.",
          "Consumption, automation, and integration of external APIs through HTTP requests for data extraction, processing, and synchronization."
        ]
      },
      {
        role: "Web Developer",
        company: "CMI Consulting",
        date: "July 2023 – November 2023",
        items: [
          "Full-stack development using Angular and Spring Boot, deploying services and SQL Server databases on Microsoft Azure.",
          "Implemented cloud-based solutions.",
          "Developed a web ticketing system that optimized response and service times.",
          "Designed database architecture and REST APIs."
        ]
      },
      {
        role: "R&D Area Leader (IDI)",
        company: "Geslab",
        date: "May 2022 – August 2022",
        items: [
          "Increased team productivity by 80%.",
          "Developed websites and APIs.",
          "Implemented hosting and domain infrastructure.",
          "Increased brand visibility by 90%."
        ]
      }
    ],
    skills: {
      languages: ['JavaScript', 'TypeScript', 'Java', 'C#', 'C++', 'Python', 'Ruby'],
      backend: ['Node.js', 'Spring Boot', 'REST APIs', 'Microservices'],
      frameworks: ['Angular', 'React', 'Ionic', 'Ruby on Rails'],
      databases: ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle'],
      cloud: ['AWS', 'Azure', 'SAP BTP'],
      automation: ['HTTP Requests', 'API Integration', 'Puppeteer', 'Playwright', 'Headless Browsers'],
      tools: ['Git', 'Scrum', 'Postman', 'Power BI', 'SAP']
    },
    projects: [
      {
        title: "Quiz Learning Platform",
        link: "https://puffolio.web.app/login",
        desc: "A web-based quiz and learning platform built with React, TypeScript, and Firebase. Implemented user authentication, random quizzes, performance tracking, and a weak-question review system to help users analyze mistakes and improve their results. Developed an administration panel to manage topics, quizzes, and questions, and deployed using Firebase Hosting.",
        tags: ["React", "TypeScript", "Firebase", "Firestore", "Authentication"]
      }
    ],
    education: {
      degree: "Bachelor’s Degree in Computer Systems Engineering",
      inst: "Universidad Privada del Norte",
      date: "Graduated 2024",
      items: [
        "GPA: 18.29 - First Place in the Graduating Class",
        <>Thesis: <a href="https://dx.doi.org/10.14569/IJACSA.2025.0160209" target="_blank" rel="noreferrer" className="project-link" style={{ display: 'inline', textDecoration: 'underline' }}>Mobile Application Based on Geolocation for the Recruitment of General Services in Trujillo, La Libertad</a></>
      ]
    },
    certifications: [
      { title: 'Generative AI Leader / Beginner', inst: 'Google Skills (GenAI Academy & WomenCISO)', year: '2026' },
      { title: 'Cybersecurity Fundamentals BootCamp', inst: 'Dojo Academy', year: '2026' },
      { title: 'Google Cloud Security Certificate: Beginner', inst: 'Google Skills', year: '2026' },
      { title: 'Ruby on Rails', inst: 'Codigofacilito', year: '2026' },
      { title: 'Advanced Power BI', inst: 'Levo Learning Center', year: '2026' },
      { title: 'Linux Fundamentals & Cybersecurity (C|CS)', inst: 'Universidad Nacional de Ingeniería', year: '2025' },
      { title: 'Python 3.12 Update Course', inst: 'Skill & Red Peruana de Certificación', year: '2025' },
      { title: 'Cloud Computing: AWS, Azure, Google Cloud', inst: 'Universidad Nacional de Ingeniería', year: '2024' },
      { title: 'CCNAv7: Intro to Networks & Programming in Python/C', inst: 'Cisco', year: '2021-2022' }
    ],
    leadership: [
      {
        title: "Aspire Leaders Program",
        role: "Participant • 2025",
        desc: "Selected for a competitive global leadership program from Harvard focused on professional development and social impact. Collaborated with young professionals internationally entirely in English.",
        icon: "Globe"
      },
      {
        title: "Student Leaders School",
        role: "Employability Advisor • 2022",
        desc: "Conducted employability workshops for the university community and promoted professional services. Created visual summaries of training sessions delivered by experts.",
        icon: "BookOpen"
      }
    ]
  },
  es: {
    hero: {
      greeting: "Hola, soy",
      role: "Ingeniera de Software • Desarrolladora Full-Stack • Entusiasta Cloud",
      location: "Perú"
    },
    summary: "Ingeniera de software con experiencia en desarrollo full-stack y fuerte enfoque en backend, especializada en Node.js, APIs REST, microservicios y plataformas cloud como AWS y Azure. Experiencia en integración de servicios, procesamiento y normalización de datos, y desarrollo de sistemas escalables en entornos de producción trabajando bajo metodologías ágiles.",
    titles: {
      experience: "Experiencia Profesional",
      skills: "Habilidades y Tecnologías",
      projects: "Proyectos Personales",
      education: "Educación",
      certifications: "Certificaciones y Capacitación",
      leadership: "Liderazgo y Actividades",
      viewProject: "Ver Proyecto"
    },
    experience: [
      {
        role: "Desarrolladora Full Stack",
        company: "Growbiz",
        date: "Febrero 2025 – Actualidad",
        items: [
          "Implementación de autenticación segura mediante tokens SAP.",
          "Desarrollo de microservicios backend con Node.js y AWS Lambda para procesamiento y descarga de archivos de gran volumen, logrando optimizar costos y rendimiento en un 75%.",
          "Desarrollo de tiles personalizados en SAPUI5 / Fiori Launchpad, integrados a servicios backend en Java.",
          "Participación activa en proyectos en la nube enfocados en seguridad, escalabilidad y experiencia de usuario.",
          "Trabajo bajo la metodología Scrum con control de versiones Git."
        ]
      },
      {
        role: "Desarrolladora Junior",
        company: "Rosett Company",
        date: "Enero 2023 – Enero 2025",
        items: [
          "Desarrollo de aplicaciones web y móviles utilizando Angular, React e Ionic.",
          "Construcción de APIs REST con Spring Boot y PostgreSQL usadas en sistemas en producción.",
          "Sistema de monitoreo en tiempo real de unidades móviles.",
          "Implementación de auditorías de seguridad por sesiones para mejorar la trazabilidad.",
          "Integración de pasarela de pagos Culqi, mejorando la eficiencia de matrícula en un 100%.",
          "Consumo, automatización e integración de APIs externas mediante HTTP requests para extracción de datos."
        ]
      },
      {
        role: "Desarrolladora Web",
        company: "CMI Consulting",
        date: "Julio 2023 – Noviembre 2023",
        items: [
          "Desarrollo full-stack empleando Angular y Spring Boot, desplegando servicios y bases de datos SQL Server en Microsoft Azure.",
          "Implementación de soluciones alojadas en la nube.",
          "Desarrollo de sistema web de tickets que optimizó tiempos de atención.",
          "Diseño de arquitectura de bases de datos y APIs REST."
        ]
      },
      {
        role: "Líder del Área I+D+I",
        company: "Geslab",
        date: "Mayo 2022 – Agosto 2022",
        items: [
          "Aumento de productividad del equipo en un 80%.",
          "Desarrollo de sitios web y APIs.",
          "Implementación de infraestructura de hosting y dominios.",
          "Aumento de la visibilidad de marca en un 90%."
        ]
      }
    ],
    skills: {
      languages: ['JavaScript', 'TypeScript', 'Java', 'C#', 'C++', 'Python', 'Ruby'],
      backend: ['Node.js', 'Spring Boot', 'REST APIs', 'Microservicios'],
      frameworks: ['Angular', 'React', 'Ionic', 'Ruby on Rails'],
      databases: ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle'],
      cloud: ['AWS', 'Azure', 'SAP BTP'],
      automation: ['HTTP Requests', 'API Integration', 'Puppeteer', 'Playwright', 'Headless Browsers'],
      tools: ['Git', 'Scrum', 'Postman', 'Power BI', 'SAP']
    },
    projects: [
      {
        title: "Plataforma de Aprendizaje y Quizzes",
        link: "https://puffolio.web.app/login",
        desc: "Plataforma web desarrollada con React, TypeScript y Firebase. Implementé autenticación de usuarios, quizzes aleatorios, seguimiento de rendimiento y un sistema de revisión de preguntas débiles. Desarrollé el panel de administración de tópicos y fue desplegada en Firebase Hosting.",
        tags: ["React", "TypeScript", "Firebase", "Firestore", "Authentication"]
      }
    ],
    education: {
      degree: "Titulada en Ingeniería de Sistemas Computacionales",
      inst: "Universidad Privada del Norte",
      date: "Egresada 2024",
      items: [
        "Promedio: 18.29 - Primer Puesto de la Promoción",
        <>Tesis: <a href="https://dx.doi.org/10.14569/IJACSA.2025.0160209" target="_blank" rel="noreferrer" className="project-link" style={{ display: 'inline', textDecoration: 'underline' }}>Mobile Application Based on Geolocation for the Recruitment of General Services in Trujillo, La Libertad</a></>
      ]
    },
    certifications: [
      { title: 'Generative AI Leader / Beginner', inst: 'Google Skills (GenAI Academy & WomenCISO)', year: '2026' },
      { title: 'BootCamp Fundamentos de Ciberseguridad', inst: 'Dojo Academy', year: '2026' },
      { title: 'Google Cloud Security Certificate: Beginner', inst: 'Google Skills', year: '2026' },
      { title: 'Ruby on Rails', inst: 'Codigofacilito', year: '2026' },
      { title: 'Power BI Avanzado', inst: 'Levo Learning Center', year: '2026' },
      { title: 'Fundamentos de Linux & Ciberseguridad (C|CS)', inst: 'Universidad Nacional de Ingeniería', year: '2025' },
      { title: 'Curso de Actualización en Python 3.12', inst: 'Skill & Red Peruana de Certificación', year: '2025' },
      { title: 'Cloud Computing: AWS, Azure, Google Cloud', inst: 'Universidad Nacional de Ingeniería', year: '2024' },
      { title: 'CCNAv7: Introducción a Redes y Python/C', inst: 'Cisco', year: '2021-2022' }
    ],
    leadership: [
      {
        title: "Aspire Leaders Program",
        role: "Participante • 2025",
        desc: "Seleccionada para un programa global competitivo de liderazgo de Harvard enfocado en desarrollo social. Colaboré con profesionales de diferentes países en actividades totalmente en inglés.",
        icon: "Globe"
      },
      {
        title: "Escuela de Líderes Estudiantiles",
        role: "Asesora de Empleabilidad • 2022",
        desc: "Realicé talleres para la comunidad universitaria. Creé resúmenes visuales de sesiones de capacitación para potenciar el enfoque y los servicios profesionales.",
        icon: "BookOpen"
      }
    ]
  }
}

function App() {
  const [lang, setLang] = useState('en')
  const content = data[lang]

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  }

  return (
    <div className="app-container">
      {/* Language Switcher */}
      <div className="lang-switcher">
        <button
          className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
          onClick={() => setLang('en')}
        >
          EN
        </button>
        <button
          className={`lang-btn ${lang === 'es' ? 'active' : ''}`}
          onClick={() => setLang('es')}
        >
          ES
        </button>
      </div>

      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={containerVars}
        >
          <motion.h1 className="hero-title" variants={itemVars}>
            {content.hero.greeting} <span className="gradient-text">Camila Vertiz Asmat</span>
          </motion.h1>
          <motion.h2 className="hero-subtitle" variants={itemVars}>
            {content.hero.role}
          </motion.h2>

          <motion.div className="hero-contact" variants={itemVars}>
            <button onClick={() => window.location.href = "mailto:" + "camila.vrtz" + "@" + "gmail.com"} className="contact-pill" style={{cursor: 'pointer'}}>
              <Mail className="contact-icon" size={20} />
              camila.vrtz@gmail.com
            </button>
            <div className="contact-pill">
              <MapPin className="contact-icon" size={20} />
              {content.hero.location}
            </div>
            <a href="https://linkedin.com/in/camila-vertiz" target="_blank" rel="noreferrer" className="contact-pill">
              <Linkedin className="contact-icon" size={20} />
              {lang === 'en' ? 'Connect on LinkedIn' : 'Conectar en LinkedIn'}
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Summary Section */}
      <motion.section
        className="section-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="glass-panel summary-box">
          <p>{content.summary}</p>
        </div>
      </motion.section>

      {/* Experience Section */}
      <section className="section-container">
        <h2 className="section-title gradient-text">{content.titles.experience}</h2>

        <div className="timeline">
          {content.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="timeline-dot"></div>
              <div className="glass-panel timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-title">{exp.role}</h3>
                    <div className="timeline-company">{exp.company} • Perú</div>
                  </div>
                  <div className="timeline-date">{exp.date}</div>
                </div>
                <ul className="timeline-list">
                  {exp.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-container">
        <h2 className="section-title gradient-text">{content.titles.skills}</h2>
        <div className="skills-grid">
          <div className="glass-panel skill-category">
            <h3><Code2 size={24} /> {lang === 'en' ? 'Languages' : 'Lenguajes'}</h3>
            <div className="skill-tags">
              {content.skills.languages.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Server size={24} /> Backend</h3>
            <div className="skill-tags">
              {content.skills.backend.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Globe size={24} /> Frameworks</h3>
            <div className="skill-tags">
              {content.skills.frameworks.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Database size={24} /> {lang === 'en' ? 'Databases' : 'Bases de Datos'}</h3>
            <div className="skill-tags">
              {content.skills.databases.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Cloud size={24} /> Cloud</h3>
            <div className="skill-tags">
              {content.skills.cloud.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Terminal size={24} /> {lang === 'en' ? 'Web Automation' : 'Automatización'}</h3>
            <div className="skill-tags">
              {content.skills.automation.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>

          <div className="glass-panel skill-category">
            <h3><Wrench size={24} /> Tools</h3>
            <div className="skill-tags">
              {content.skills.tools.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section-container">
        <h2 className="section-title gradient-text">{content.titles.projects}</h2>
        {content.projects.map((proj, idx) => (
          <motion.div
            key={idx}
            className="glass-panel project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="project-header">
              <h3 className="project-title">{proj.title}</h3>
              <a href={proj.link} target="_blank" rel="noreferrer" className="project-link">
                {content.titles.viewProject} <ExternalLink size={20} />
              </a>
            </div>
            <p className="project-desc">{proj.desc}</p>
            <div className="skill-tags">
              {proj.tags.map(tag => <span key={tag} className="skill-tag">{tag}</span>)}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Education & Training Section */}
      <section className="section-container">
        <h2 className="section-title gradient-text">{content.titles.education}</h2>

        <div className="timeline" style={{ marginBottom: '4rem' }}>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="glass-panel timeline-content">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-title">{content.education.degree}</h3>
                  <div className="timeline-company">{content.education.inst}</div>
                </div>
                <div className="timeline-date">{content.education.date}</div>
              </div>
              <ul className="timeline-list">
                {content.education.items.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '2rem', textAlign: 'center' }}>
          {content.titles.certifications}
        </h3>

        <div className="training-list">
          {content.certifications.map((item, index) => (
            <div key={index} className="glass-panel training-item">
              <Award className="training-icon" size={24} />
              <div className="training-info">
                <h4>{item.title}</h4>
                <p>{item.inst} • {item.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-container">
        <h2 className="section-title gradient-text">{content.titles.leadership}</h2>

        <div className="skills-grid">
          {content.leadership.map((item, idx) => {
            const Icon = item.icon === 'Globe' ? Globe : BookOpen;
            return (
              <div key={idx} className="glass-panel skill-category" style={{ padding: '2.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                  <Icon size={28} /> {item.title}
                </h3>
                <p style={{ color: 'var(--primary)', marginBottom: '1rem', fontWeight: 600 }}>{item.role}</p>
                <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Camila Vertiz Asmat. Built with React & Vite.</p>
      </footer>
    </div>
  )
}

export default App
