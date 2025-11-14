import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Cpu, 
  User,
  ArrowDown,
  Globe
} from 'lucide-react';

// IMPORTANT: Make sure this path matches your image file in 'src/assets/'
// For example: import profilePic from './assets/teena.png';
import profilePic from './assets/profilepic.png';

// --- Data ---
// We embed the JSON data directly into the file for this single-file setup.
const resumeData = {
  "personalInfo": {
    "name": "Shaik Teena",
    "mobile": "+919949974839",
    "email": "teenasheik36@gmail.com",
    "linkedin": "www.linkedin.com/in/shaik-teena-526388221",
    "location": "Andhra Pradesh, India"
  },
  "careerObjective": "Aspiring Full Stack Developer and AI enthusiast seeking to apply my technical skills in web development and machine learning to build scalable, user-centered applications. Committed to continuous learning and contributing to innovative projects that create real-world impact.",
  "education": [
    {
      "degree": "Master of Technology in Artificial Intelligence and Machine Learning",
      "institution": "SRM University, AP",
      "dateRange": "August 2024 - May 2026",
      "cgpa": "8.43"
    },
    {
      "degree": "Bachelors of Engineering in Computer Science Engineering",
      "institution": "RISE Krishna Sai group of institutions",
      "dateRange": "July 2019 - May 2023",
      "cgpa": "7.0"
    },
    {
      "degree": "State Board of intermediate Education",
      "institution": "Sri Chaitanya jr college",
      "dateRange": "May 2017 - April 2019",
      "cgpa": "8.90"
    },
    {
      "degree": "State Board of Secondary Education",
      "institution": "Apex high School",
      "dateRange": "April 2017",
      "cgpa": "9.3"
    }
  ],
  "technicalSkills": [
    {
      "category": "Programming Languages / Libraries",
      "skills": ["Python", "C", "Java", "Pandas", "Numpy", "Tensorflow"]
    },
    {
      "category": "AI/ML",
      "skills": ["LLM", "NLP", "CNN"]
    },
    {
      "category": "Database",
      "skills": ["SQL"]
    },
    {
      "category": "Web Development",
      "skills": ["HTML/CSS", "JavaScript"]
    },
    {
      "category": "Office Tools",
      "skills": ["MS Word", "Excel", "PowerPoint", "UI-Tool"]
    },
    {
      "category": "Cloned Webpages",
      "skills": ["Netflix", "Zomato", "Dopetrope", "Cdnjs"]
    }
  ],
  "projects": [
    {
      "title": "SEA ANIMAL IDENTIFICATION",
      "technologies": ["Python", "Deep Learning", "CNN", "Image processing", "Tensorflow"],
      "date": "Feb 2025",
      "description": "Created and deployed a CNN-powered Sea Animal Classifier in Flask, analyzing 10,000+ annotated images for live multi-class detection with a top accuracy of 43.6%. Built a user-friendly web interface enabling users to upload and classify images instantly, lowering manual species identification time by 80%..."
    },
    {
      "title": "AI-HEALTH REPORT SUMMARIZATION",
      "technologies": ["NLP", "BART", "FLAN-T5", "Hugging Face", "Gradio"],
      "date": "Jan 2025",
      "description": "Developed a web-based application that leverages transformer-based NLP models (BART, FLAN- T5) to automatically summarize complex medical reports. Used Hugging Face and Gradio to build and deploy the system, improving readability and aiding faster decision- making for healthcare professionals."
    },
    {
      "title": "AUTOMATED EMAIL DELETION",
      "technologies": ["UI PATH"],
      "date": "Nov 2024",
      "description": "Developed an automated workflow using UiPath to identify and delete unwanted or spam emails from Outlook/Gmail based on predefined filters such as subject keywords, sender address, or age of emails."
    },
    {
      "title": "DOCUMENT TEXT EXTRACTION WEBPAGE USING OCR",
      "technologies": ["Python", "HTML", "JavaScript", "Tesseract OCR"],
      "date": "Oct 2024",
      "description": "Developed a web-based application that extracts text from images using Optical Character Recognition (OCR) technology. The system processes uploaded images and converts them into editable text using Tesseract OCR, ensuring high accuracy in text recognition and extraction."
    },
    {
      "title": "LIVE LEAF STATUS DETECTION",
      "technologies": ["Open CV", "Python", "Machine Learning"],
      "date": "Oct 2024",
      "description": "This project detects the status of leaves (Healthy, Rusty, or Powdery) using computer vision and a camera feed. It processes images in real-time with Python-based backend algorithms for classification."
    },
    {
      "title": "FEEDBACK MANAGEMENT SYSTEM",
      "technologies": ["HTML", "CSS", "JavaScript", "PHP"],
      "date": "Dec 2022",
      "description": "A feedback management system is a software solution designed to collect, analyse, and act upon feedback from customers, employees, or users, facilitating businesses in making data-driven decisions and improving overall satisfaction."
    }
  ],
  "languages": [
    {
      "language": "English",
      "proficiency": "Full professional proficiency"
    },
    {
      "language": "Urdu",
      "proficiency": "Native proficiency"
    },
    {
      "language": "Hindi",
      "proficiency": "Full professional proficiency"
    },
    {
      "language": "Telugu",
      "proficiency": "Full professional proficiency"
    }
  ]
};

// --- Navigation Links ---
const navLinks = [
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Cpu },
  { name: 'Projects', href: '#projects', icon: Briefcase },
  { name: 'Education', href: '#education', icon: GraduationCap },
  { name: 'Contact', href: '#contact', icon: Mail },
];

// --- NavLinkItems Component (Moved Outside) ---
const NavLinkItems = ({ isMobile = false, toggleMobileMenu }) => (
  navLinks.map((link) => (
    <a
      key={link.name}
      href={link.href}
      onClick={isMobile ? toggleMobileMenu : undefined}
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isMobile
          ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
          : 'text-gray-300 hover:text-cyan-400'
      }`}
    >
      <link.icon className="h-4 w-4" />
      {link.name}
    </a>
  ))
);

// --- Header Component ---
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Name */}
          <div className="shrink-0">
            <a href="#home" className="text-2xl font-bold text-white transition-colors hover:text-cyan-400">
              {resumeData.personalInfo.name}
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLinkItems isMobile={false} toggleMobileMenu={toggleMobileMenu} />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-gray-800 z-40 p-4 border-b border-gray-700">
          <div className="flex flex-col space-y-2">
            <NavLinkItems isMobile={true} toggleMobileMenu={toggleMobileMenu} />
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Hero Component (With Profile Picture) ---
const Hero = ({ personalInfo, objective }) => (
  <section id="home" className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-8 relative">
    {/* Flex container for responsive layout */}
    <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-5xl">
      
      {/* Profile Picture */}
      <div className="shrink-0">
        <img
          src={profilePic}
          alt={personalInfo.name}
          className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-cyan-400 shadow-lg transform transition-transform duration-300 hover:scale-105"
          onError={(e) => { 
            // This is a fallback in case the image fails to load
            e.target.onerror = null; 
            // Creates a placeholder with initials 'S T'
            e.target.src = 'https://placehold.co/256x256/374151/7DD3FC?text=S+T'; 
          }}
        />
      </div>

      {/* Text Content */}
      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-5xl sm:text-7xl font-extrabold mb-4 leading-tight">
          {personalInfo.name}
        </h1>
        <p className="text-xl sm:text-2xl text-cyan-400 font-medium mb-8">
          Aspiring Full Stack Developer & AI Enthusiast
        </p>
        <p className="text-lg text-gray-300 mb-12">
          {objective}
        </p>
        
        {/* Contact Icons */}
        <div className="flex justify-center md:justify-start space-x-6 mb-12">
          <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Email">
            <Mail className="h-7 w-7" />
          </a>
          <a href={`https:${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-7 w-7" />
          </a>
          <a href={`tel:${personalInfo.mobile}`} className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Phone">
            <Phone className="h-7 w-7" />
          </a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Location">
            <MapPin className="h-7 w-7" />
          </a>
        </div>
      </div>
    </div>
    
    {/* Scroll Down Arrow */}
    <a href="#about" className="absolute bottom-10 animate-bounce">
      <ArrowDown className="h-8 w-8 text-gray-500 hover:text-cyan-400" />
    </a>
  </section>
);

// --- Section Wrapper Component ---
const Section = ({ id, title, children }) => (
  <section id={id} className="py-20 px-4 sm:px-10 max-w-7xl mx-auto border-t border-gray-800">
    <h2 className="text-4xl font-bold text-center mb-16">
      <span className="text-cyan-400">{title}</span>
    </h2>
    {children}
  </section>
);

// --- Skills Component ---
const Skills = ({ skills }) => (
  <div className="space-y-10">
    {skills.map((category) => (
      <div key={category.category}>
        <h3 className="text-2xl font-semibold text-center text-white mb-6">{category.category}</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="bg-gray-800 text-gray-300 rounded-full px-5 py-2 text-sm font-medium shadow-md border border-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// --- Projects Component ---
const Projects = ({ projects }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {projects.map((project) => (
      <div
        key={project.title}
        className="bg-gray-800 rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/30 border border-gray-700 flex flex-col"
      >
        <div className="p-6 grow">
          <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{project.date}</span>
          <p className="text-gray-300 mt-4 mb-5 text-sm grow">{project.description}</p>
        </div>
        <div className="p-6 bg-gray-800/50">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-gray-700 text-gray-300 text-xs rounded-full px-3 py-1 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

// --- Education Component (Timeline) ---
const Education = ({ education }) => (
  <div className="max-w-3xl mx-auto">
    <div className="relative border-l-2 border-cyan-500 pl-10">
      {education.map((edu, index) => (
        <div key={index} className="mb-12 relative">
          {/* Timeline Dot */}
          <div className="absolute -left-12.5 top-1">
            <div className="w-5 h-5 bg-cyan-500 rounded-full border-4 border-gray-900"></div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
            <span className="text-sm text-gray-400">{edu.dateRange}</span>
            <h3 className="text-xl font-bold text-white mt-1">{edu.degree}</h3>
            <p className="text-lg text-gray-300 italic mt-1">{edu.institution}</p>
            <p className="text-md text-cyan-400 mt-2">CGPA: {edu.cgpa}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Contact Component ---
const Contact = ({ personalInfo, languages }) => (
  <div className="text-center max-w-3xl mx-auto">
    <p className="text-xl text-gray-300 mb-10">
      I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {/* Contact Details */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 text-left space-y-4">
        <h3 className="text-2xl font-bold text-white mb-4">Get in Touch</h3>
        <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
          <Mail className="h-5 w-5 text-cyan-400" />
          <span>{personalInfo.email}</span>
        </a>
        <a href={`tel:${personalInfo.mobile}`} className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
          <Phone className="h-5 w-5 text-cyan-400" />
          <span>{personalInfo.mobile}</span>
        </a>
        <a href={`https:${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors">
          <Linkedin className="h-5 w-5 text-cyan-400" />
          <span>LinkedIn Profile</span>
        </a>
        <div className="flex items-center gap-3 text-gray-300">
          <MapPin className="h-5 w-5 text-cyan-400" />
          <span>{personalInfo.location}</span>
        </div>
      </div>
      
      {/* Languages */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 text-left space-y-4">
        <h3 className="text-2xl font-bold text-white mb-4">Languages</h3>
        {languages.map(lang => (
          <div key={lang.language} className="flex items-center gap-3 text-gray-300">
            <Globe className="h-5 w-5 text-cyan-400" />
            <div>
              <span className="font-semibold">{lang.language}:</span>
              <span className="ml-2 text-gray-400">{lang.proficiency}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Footer Component ---
const Footer = ({ name }) => (
  <footer className="py-10 bg-gray-900 border-t border-gray-800 text-center text-gray-500">
    <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
  </footer>
);

// --- Main App Component ---
export default function App() {
  return (
    <div className="bg-gray-900 text-gray-100 font-sans scroll-smooth">
      {/* This assumes the Inter font is loaded globally in your index.html, 
        and 'font-sans' is configured in tailwind.config.js to use it.
      */}
      <Header />
      <main>
        {/* Hero is also the "About" section */}
        <Hero 
          id="about" 
          personalInfo={resumeData.personalInfo} 
          objective={resumeData.careerObjective} 
        />
        
        <Section id="skills" title="Technical Skills">
          <Skills skills={resumeData.technicalSkills} />
        </Section>

        <Section id="projects" title="Projects">
          <Projects projects={resumeData.projects} />
        </Section>

        <Section id="education" title="Education">
          <Education education={resumeData.education} />
        </Section>

        <Section id="contact" title="Contact Me">
          <Contact 
            personalInfo={resumeData.personalInfo} 
            languages={resumeData.languages} 
          />
        </Section>
      </main>
      <Footer name={resumeData.personalInfo.name} />
    </div>
  );
}