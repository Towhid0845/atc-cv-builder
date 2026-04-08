import { useState, useEffect } from 'react';
import { Download, Plus, Trash2, FileText, Briefcase, Save } from 'lucide-react';

export default function ATSCVBuilder() {
  const defaultProfiles = {
    'Software Engineer': {
      fullName: 'Md. Towhiduzzaman',
      email: 'towhid0845@gmail.com',
      phone: '+880 1521541218',
      location: 'Dhaka, Bangladesh',
      linkedin: 'linkedin.com/in/iamtowhid',
      github: 'github.com/Towhid0845',
      portfolio: 'https://iamtowhid.netlify.app/',
      tagline: 'Software Engineer | React.js • Vue.js • Angular • Node.js/Express',
      summary: 'Software Engineer with 3+ years of experience building scalable web applications and enterprise software. Specialized in modern JavaScript ecosystems with expertise in React.js, Vue.js, Angular, and Node.js. Proven track record of delivering high-impact solutions for recruitment platforms, ERP systems, and e-commerce applications.',
      experiences: [
        { 
          title: 'Software Engineer', 
          company: 'Jobdesk', 
          startDate: 'April 2025', 
          endDate: 'Present', 
          responsibilities: [
            'Built a React.js plugin (job spider) to get the xpath of any web element and create spider code using API',
            'Maintained Jobdesk\'s Place SAAS recruitment system using Angular and Chart.js, delivering cross-browser compatible UI',
            'Built a Vue.js-based Chrome Extension to scrape candidate profile data from LinkedIn using Vuex for state management',
            'Integrated Unipile API with Jobdesk Enterprise Software for multi-app chat feature (WhatsApp, LinkedIn, etc.)',
            'Maintained Jobdesk\'s home app using ASP.NET MVC, JavaScript (ES6+), jQuery, TailwindCSS'
          ] 
        },
        { 
          title: 'Frontend Developer', 
          company: 'Nogor Solutions Ltd.', 
          startDate: 'July 2023', 
          endDate: 'March 2025', 
          responsibilities: [
            'Led frontend development for 10+ enterprise applications including CMS, EMS, and ERP systems',
            'Developed Nassa Requisition Software frontend, serving 50+ corporate clients',
            'Implemented state management solutions using Vuex, improving application performance by 25%',
            'Created responsive interfaces from Figma designs, ensuring cross-browser compatibility'
          ] 
        },
        { 
          title: 'Web Developer', 
          company: 'ServerAnywhere', 
          startDate: 'June 2022', 
          endDate: 'June 2023', 
          responsibilities: [
            'Developed full-stack MERN applications with Redux state management',
            'Built responsive user interfaces using React.js, Material UI, and React Bootstrap',
            'Collaborated with backend teams to implement RESTful APIs and optimize data handling',
            'Contributed to e-commerce platforms with payment integration and user authentication'
          ] 
        }
      ],
      education: [
        { degree: 'B.Sc in Computer Science & Engineering', institution: 'East West University', year: '2016 - 2021 | CGPA: 3.59' },
        { degree: 'Higher Secondary Certificate (HSC)', institution: 'Sheikh Amanullah Degree College', year: '2012 - 2014 | GPA: 4.40' }
      ],
      skills: {
        'Frontend Development': ['JavaScript/ES6+', 'TypeScript', 'React.js/Next.js', 'Redux', 'Vue.js', 'Vuex/Pinia', 'Angular', 'HTML5/CSS3', 'SASS', 'Tailwind CSS', 'Bootstrap', 'Material UI', 'jQuery'],
        'Backend Development': ['Node.js/Express.js', 'PHP/Laravel', 'ASP.NET MVC', 'REST APIs', 'MVC Architecture'],
        'Databases': ['MySQL', 'PostgreSQL', 'MongoDB'],
        'Tools & Platforms': ['Git', 'Docker', 'Webpack/Vite', 'Postman', 'Chrome DevTools', 'Netlify', 'Vercel', 'Render'],
        'Design & Prototyping': ['Figma', 'UI/UX Design', 'Photoshop', 'Illustrator']
      },
      certifications: [
        { title: 'The Ultimate React JS', institution: 'Udemy - by Jonas Schmedtmann', year: '84 hours on-demand video' },
        { title: 'Web Development', institution: 'Dreamland IT and Software', year: 'Mar 2020 - Aug 2020' },
        { title: 'Responsive Web Design', institution: 'Creative IT Institute', year: 'Jan 2019 - Jun 2019' }
      ]
    },
    'Full Stack Developer': {
      fullName: 'Md. Towhiduzzaman',
      email: 'towhid0845@gmail.com',
      phone: '+880 1521541218',
      location: 'Dhaka, Bangladesh',
      linkedin: 'linkedin.com/in/iamtowhid',
      github: 'github.com/Towhid0845',
      portfolio: 'https://iamtowhid.netlify.app/',
      tagline: 'Full Stack Developer | MERN Stack • Vue.js • Angular • ASP.NET',
      summary: 'Full Stack Developer with 3+ years of experience building end-to-end web applications using modern JavaScript frameworks and backend technologies. Proficient in MERN stack, Vue.js ecosystem, and ASP.NET MVC. Strong problem-solving skills with expertise in both frontend and backend development.',
      experiences: [
        { 
          title: 'Software Engineer', 
          company: 'Jobdesk', 
          startDate: 'April 2025', 
          endDate: 'Present', 
          responsibilities: [
            'Developed full-stack solutions using React.js, Vue.js, Angular, and ASP.NET MVC',
            'Built Chrome Extension with Vue.js and integrated backend APIs for data synchronization',
            'Implemented RESTful APIs and integrated third-party services (Unipile API)',
            'Designed and maintained database schemas for recruitment platform',
            'Created responsive frontends with modern CSS frameworks (TailwindCSS, Bootstrap)'
          ] 
        },
        { 
          title: 'Frontend Developer', 
          company: 'Nogor Solutions Ltd.', 
          startDate: 'July 2023', 
          endDate: 'March 2025', 
          responsibilities: [
            'Developed full-stack enterprise applications using Vue.js and PHP/Laravel',
            'Built RESTful APIs and integrated with MySQL databases',
            'Implemented complex state management using Vuex and backend data flow',
            'Created 10+ full-featured CMS, EMS, and ERP systems from scratch'
          ] 
        },
        { 
          title: 'Web Developer', 
          company: 'ServerAnywhere', 
          startDate: 'June 2022', 
          endDate: 'June 2023', 
          responsibilities: [
            'Built full-stack MERN applications with MongoDB, Express.js, React.js, and Node.js',
            'Designed RESTful APIs and implemented authentication systems',
            'Managed PostgreSQL and MongoDB databases with optimized queries',
            'Deployed applications on cloud platforms (Netlify, Vercel, Render)'
          ] 
        }
      ],
      education: [
        { degree: 'B.Sc in Computer Science & Engineering', institution: 'East West University', year: '2016 - 2021 | CGPA: 3.59' },
        { degree: 'Higher Secondary Certificate (HSC)', institution: 'Sheikh Amanullah Degree College', year: '2012 - 2014 | GPA: 4.40' }
      ],
      skills: {
        'Frontend Development': ['React.js/Next.js', 'Redux', 'Vue.js', 'Vuex/Pinia', 'Angular', 'JavaScript/ES6+', 'TypeScript', 'HTML5/CSS3', 'Tailwind CSS', 'Bootstrap'],
        'Backend Development': ['Node.js/Express.js', 'PHP/Laravel', 'ASP.NET MVC', 'REST APIs', 'MVC Architecture', 'Authentication & Authorization'],
        'Databases': ['MongoDB', 'MySQL', 'PostgreSQL', 'Database Design', 'Query Optimization'],
        'DevOps & Tools': ['Git', 'Docker', 'CI/CD', 'Netlify', 'Vercel', 'Render', 'Postman'],
        'Other Skills': ['Figma', 'UI/UX Design', 'Agile/Scrum', 'Problem Solving']
      },
      certifications: [
        { title: 'The Ultimate React JS', institution: 'Udemy - by Jonas Schmedtmann', year: '84 hours on-demand video' },
        { title: 'Web Development', institution: 'Dreamland IT and Software', year: 'Mar 2020 - Aug 2020' },
        { title: 'Responsive Web Design', institution: 'Creative IT Institute', year: 'Jan 2019 - Jun 2019' }
      ]
    },
    'Senior Full Stack Developer': {
      fullName: 'Md. Towhiduzzaman',
      email: 'towhid0845@gmail.com',
      phone: '+880 1521541218',
      location: 'Dhaka, Bangladesh',
      linkedin: 'linkedin.com/in/iamtowhid',
      github: 'github.com/Towhid0845',
      portfolio: 'https://iamtowhid.netlify.app/',
      tagline: 'Senior Full Stack Developer | Technical Leadership • System Architecture • MERN/MEVN',
      summary: 'Senior Full Stack Developer with 3+ years of experience leading development teams and architecting scalable enterprise applications. Expert in MERN/MEVN stacks with proven leadership in delivering complex solutions for 50+ corporate clients. Specialized in system design, performance optimization, and mentoring junior developers.',
      experiences: [
        { 
          title: 'Software Engineer', 
          company: 'Jobdesk', 
          startDate: 'April 2025', 
          endDate: 'Present', 
          responsibilities: [
            'Architected and developed React.js plugin system for web scraping automation',
            'Led technical implementation of multi-framework recruitment platform (Angular, Vue.js, ASP.NET)',
            'Designed and integrated complex third-party API systems (Unipile) for enterprise chat features',
            'Mentored junior developers on best practices and code quality standards',
            'Optimized application performance resulting in 30% faster load times'
          ] 
        },
        { 
          title: 'Frontend Developer (Team Lead)', 
          company: 'Nogor Solutions Ltd.', 
          startDate: 'July 2023', 
          endDate: 'March 2025', 
          responsibilities: [
            'Led frontend development team for 10+ enterprise applications (CMS, EMS, ERP)',
            'Architected Nassa Requisition Software serving 50+ corporate clients',
            'Improved application performance by 25% through Vuex state optimization',
            'Established coding standards and conducted code reviews',
            'Collaborated with stakeholders to translate business requirements into technical solutions'
          ] 
        },
        { 
          title: 'Web Developer', 
          company: 'ServerAnywhere', 
          startDate: 'June 2022', 
          endDate: 'June 2023', 
          responsibilities: [
            'Developed production-ready MERN stack applications with scalable architecture',
            'Designed RESTful APIs and microservices architecture',
            'Implemented CI/CD pipelines and automated deployment processes',
            'Mentored team members on React.js best practices and Redux patterns'
          ] 
        }
      ],
      education: [
        { degree: 'B.Sc in Computer Science & Engineering', institution: 'East West University', year: '2016 - 2021 | CGPA: 3.59' },
        { degree: 'Higher Secondary Certificate (HSC)', institution: 'Sheikh Amanullah Degree College', year: '2012 - 2014 | GPA: 4.40' }
      ],
      skills: {
        'Technical Leadership': ['System Architecture', 'Code Review', 'Mentoring', 'Technical Documentation', 'Agile/Scrum Leadership'],
        'Frontend Expertise': ['React.js/Next.js', 'Vue.js', 'Angular', 'State Management (Redux/Vuex)', 'TypeScript', 'Performance Optimization'],
        'Backend Expertise': ['Node.js/Express.js', 'PHP/Laravel', 'ASP.NET MVC', 'Microservices', 'REST APIs', 'GraphQL'],
        'Database & DevOps': ['MongoDB', 'MySQL', 'PostgreSQL', 'Docker', 'CI/CD', 'Git', 'Cloud Deployment'],
        'Soft Skills': ['Team Leadership', 'Project Management', 'Client Communication', 'Problem Solving']
      },
      certifications: [
        { title: 'The Ultimate React JS', institution: 'Udemy - by Jonas Schmedtmann', year: '84 hours on-demand video' },
        { title: 'Web Development', institution: 'Dreamland IT and Software', year: 'Mar 2020 - Aug 2020' },
        { title: 'Responsive Web Design', institution: 'Creative IT Institute', year: 'Jan 2019 - Jun 2019' }
      ]
    },
    'Senior Frontend Developer': {
      fullName: 'Md. Towhiduzzaman',
      email: 'towhid0845@gmail.com',
      phone: '+880 1521541218',
      location: 'Dhaka, Bangladesh',
      linkedin: 'linkedin.com/in/iamtowhid',
      github: 'github.com/Towhid0845',
      portfolio: 'https://iamtowhid.netlify.app/',
      tagline: 'Senior Frontend Developer | React • Vue • Angular • UI/UX Excellence',
      summary: 'Senior Frontend Developer with 3+ years of experience crafting high-performance, user-centric web applications. Expert in React.js, Vue.js, and Angular with a strong focus on UI/UX, performance optimization, and modern frontend architecture. Led development of 10+ enterprise applications serving thousands of users.',
      experiences: [
        { 
          title: 'Software Engineer', 
          company: 'Jobdesk', 
          startDate: 'April 2025', 
          endDate: 'Present', 
          responsibilities: [
            'Developed complex React.js plugin for automated web scraping with custom XPath selector',
            'Maintained large-scale Angular application with Chart.js data visualizations',
            'Built production-ready Chrome Extension using Vue.js and Vuex state management',
            'Optimized frontend performance achieving 90+ Lighthouse scores',
            'Ensured cross-browser compatibility and responsive design across all platforms'
          ] 
        },
        { 
          title: 'Frontend Developer (Lead)', 
          company: 'Nogor Solutions Ltd.', 
          startDate: 'July 2023', 
          endDate: 'March 2025', 
          responsibilities: [
            'Led frontend architecture for 10+ enterprise applications (CMS, EMS, ERP)',
            'Translated Figma designs into pixel-perfect, responsive interfaces',
            'Improved application performance by 25% through advanced Vuex optimization',
            'Implemented comprehensive component libraries and design systems',
            'Mentored junior developers on modern frontend best practices'
          ] 
        },
        { 
          title: 'Web Developer', 
          company: 'ServerAnywhere', 
          startDate: 'June 2022', 
          endDate: 'June 2023', 
          responsibilities: [
            'Built responsive, accessible React.js interfaces with Material UI and React Bootstrap',
            'Implemented complex Redux state management for large applications',
            'Collaborated with UX designers to create intuitive user experiences',
            'Optimized frontend bundle sizes and implemented code splitting'
          ] 
        }
      ],
      education: [
        { degree: 'B.Sc in Computer Science & Engineering', institution: 'East West University', year: '2016 - 2021 | CGPA: 3.59' },
        { degree: 'Higher Secondary Certificate (HSC)', institution: 'Sheikh Amanullah Degree College', year: '2012 - 2014 | GPA: 4.40' }
      ],
      skills: {
        'Frontend Frameworks': ['React.js/Next.js', 'Vue.js/Nuxt.js', 'Angular', 'Redux', 'Vuex/Pinia', 'React Query'],
        'Core Technologies': ['JavaScript/ES6+', 'TypeScript', 'HTML5', 'CSS3', 'SASS/SCSS', 'Webpack/Vite'],
        'UI/UX & Design': ['Tailwind CSS', 'Bootstrap', 'Material UI', 'Figma', 'Responsive Design', 'Accessibility (WCAG)'],
        'Performance & Testing': ['Performance Optimization', 'Code Splitting', 'Lazy Loading', 'Chrome DevTools', 'Cross-browser Testing'],
        'Tools & Workflow': ['Git', 'npm/yarn', 'ESLint/Prettier', 'Postman', 'Agile/Scrum']
      },
      certifications: [
        { title: 'The Ultimate React JS', institution: 'Udemy - by Jonas Schmedtmann', year: '84 hours on-demand video' },
        { title: 'Web Development', institution: 'Dreamland IT and Software', year: 'Mar 2020 - Aug 2020' },
        { title: 'Responsive Web Design', institution: 'Creative IT Institute', year: 'Jan 2019 - Jun 2019' }
      ]
    }
  };

  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem('cvProfiles');
    return saved ? JSON.parse(saved) : defaultProfiles;
  });

  const [currentProfile, setCurrentProfile] = useState('Software Engineer');
  const [formData, setFormData] = useState(profiles[currentProfile]);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    localStorage.setItem('cvProfiles', JSON.stringify(profiles));
  }, [profiles]);

  const switchProfile = (profileName) => {
    setCurrentProfile(profileName);
    setFormData(profiles[profileName]);
    setShowPreview(false);
  };

  const saveCurrentProfile = () => {
    const newProfiles = { ...profiles, [currentProfile]: formData };
    setProfiles(newProfiles);
    alert(`✅ Profile "${currentProfile}" saved successfully!`);
  };

  const createNewProfile = () => {
    const profileName = prompt('Enter new profile name (e.g., "Backend Developer"):');
    if (profileName && profileName.trim() && !profiles[profileName.trim()]) {
      const newProfiles = { ...profiles, [profileName.trim()]: { ...formData } };
      setProfiles(newProfiles);
      setCurrentProfile(profileName.trim());
      alert(`✅ New profile "${profileName.trim()}" created!`);
    } else if (profiles[profileName?.trim()]) {
      alert('⚠️ Profile with this name already exists!');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experiences: [...formData.experiences, { title: '', company: '', startDate: '', endDate: '', responsibilities: [''] }]
    });
  };

  const removeExperience = (index) => {
    const newExperiences = formData.experiences.filter((_, i) => i !== index);
    setFormData({ ...formData, experiences: newExperiences });
  };

  const updateExperience = (index, field, value) => {
    const newExperiences = [...formData.experiences];
    newExperiences[index][field] = value;
    setFormData({ ...formData, experiences: newExperiences });
  };

  const addResponsibility = (expIndex) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities.push('');
    setFormData({ ...formData, experiences: newExperiences });
  };

  const removeResponsibility = (expIndex, respIndex) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities = newExperiences[expIndex].responsibilities.filter((_, i) => i !== respIndex);
    setFormData({ ...formData, experiences: newExperiences });
  };

  const updateResponsibility = (expIndex, respIndex, value) => {
    const newExperiences = [...formData.experiences];
    newExperiences[expIndex].responsibilities[respIndex] = value;
    setFormData({ ...formData, experiences: newExperiences });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { degree: '', institution: '', year: '' }]
    });
  };

  const removeEducation = (index) => {
    const newEducation = formData.education.filter((_, i) => i !== index);
    setFormData({ ...formData, education: newEducation });
  };

  const updateEducation = (index, field, value) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    setFormData({ ...formData, education: newEducation });
  };

  const addCertification = () => {
    setFormData({
      ...formData,
      certifications: [...formData.certifications, { title: '', institution: '', year: '' }]
    });
  };

  const removeCertification = (index) => {
    const newCertifications = formData.certifications.filter((_, i) => i !== index);
    setFormData({ ...formData, certifications: newCertifications });
  };

  const updateCertification = (index, field, value) => {
    const newCertifications = [...formData.certifications];
    newCertifications[index][field] = value;
    setFormData({ ...formData, certifications: newCertifications });
  };

const addSkill = (category) => {
    const newSkills = { ...formData.skills };
    newSkills[category].push('');
    setFormData({ ...formData, skills: newSkills });
  };

  const removeSkill = (category, index) => {
    const newSkills = { ...formData.skills };
    newSkills[category] = newSkills[category].filter((_, i) => i !== index);
    setFormData({ ...formData, skills: newSkills });
  };

  const updateSkill = (category, index, value) => {
    const newSkills = { ...formData.skills };
    newSkills[category][index] = value;
    setFormData({ ...formData, skills: newSkills });
  };

  const addSkillCategory = () => {
    const categoryName = prompt('Enter new skill category name:');
    if (categoryName && categoryName.trim()) {
      const newSkills = { ...formData.skills };
      newSkills[categoryName.trim()] = [''];
      setFormData({ ...formData, skills: newSkills });
    }
  };

  const removeSkillCategory = (category) => {
    const newSkills = { ...formData.skills };
    delete newSkills[category];
    setFormData({ ...formData, skills: newSkills });
  };

  const generateCVHTML = () => {
    let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&display=swap" rel="stylesheet">
      <title>${formData.fullName} - CV</title>
      <style>
        @page {
          margin: 0.4in 0.5in 0.2in !important;
          size: A4;
        }
        @page:first{
          margin-top: 0.1in !important;
        }
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
        }
        body {
          // font-family: Inter, sans-serif;
          font-family: "Merriweather", serif;
          line-height: 1.6;
          max-width: 800px;
          margin: 0 auto;
          padding: 0px;
          color: #333;
        }
        h1 {
          font-size: 24px;
          margin-bottom: 5px;
          color: #000;
          text-align: center;
        }
        .tagline {
          font-size: 13px;
          color: #555;
          text-align: center;
          margin-bottom: 8px;
          font-weight: 500;
        }
        .contact {
          font-size: 11px;
          color: #666;
          margin-bottom: 20px;
          border-bottom: 1px solid #ddd;
          padding-bottom: 10px;
          text-align: center;
        }
        .contact a {
          color: #0066cc;
          text-decoration: none;
        }
        h2 {
          font-size: 14px;
          text-transform: uppercase;
          border-bottom: 2px solid #000;
          padding-bottom: 5px;
          margin-top: 20px;
          margin-bottom: 10px;
        }
        .job-title {
          font-weight: bold;
          font-size: 13px;
          margin-top: 10px;
        }
        .company {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        .company a {
          color: #0066cc;
          text-decoration: none;
        }
        ul {
          margin: 5px 0;
          padding-left: 20px;
        }
        li {
          font-size: 12px;
          margin-bottom: 3px;
        }
        .education-item, .cert-item {
          margin-bottom: 10px;
        }
        .degree, .cert-title {
          font-weight: bold;
          font-size: 13px;
        }
        .institution {
          font-size: 12px;
          color: #666;
        }
        .skills {
          font-size: 12px;
          line-height: 1.8;
        }
        .summary {
          font-size: 12px;
          margin-bottom: 15px;
        }
      </style>
    </head>
    <body>
      <h1>${formData.fullName}</h1>
      ${formData.tagline ? `<div class="tagline">${formData.tagline}</div>` : ''}
      <div class="contact">
        ${formData.email} | ${formData.phone}${formData.location ? ` | ${formData.location}` : ''}<br>
        ${formData.linkedin ? `LinkedIn: <a href="https://${formData.linkedin}" target="_blank">${formData.linkedin}</a>` : ''}
        ${formData.github ? ` | GitHub: <a href="https://${formData.github}" target="_blank">${formData.github}</a>` : ''}
        ${formData.portfolio ? ` | Portfolio: <a href="https://${formData.portfolio}" target="_blank">${formData.portfolio}</a>` : ''}
      </div>
    `;

    if (formData.summary) {
        html += `
        <h2>Professional Summary</h2>
        <div class="summary">${formData.summary}</div>
      `;
    }

    if (formData.experiences.some(exp => exp.title || exp.company)) {
      html += `
      <h2>Professional Experience</h2>
      `;
      formData.experiences.forEach(exp => {
        if (exp.title || exp.company) {
          html += `
            <div class="job-title">${exp.title}</div>
            <div class="company"><a href="https://${exp.url}" target="_blank">${exp.company}</a>${exp.startDate || exp.endDate ? ` | ${exp.startDate} - ${exp.endDate || 'Present'}` : ''}</div>
            <ul>
          `;
          exp.responsibilities.forEach(resp => {
            if (resp.trim()) {
              html += `    <li>${resp}</li>\n`;
            }
          });
          html += `  </ul>\n`;
        }
      });
    }

    if (formData.education.some(edu => edu.degree || edu.institution)) {
      html += `
      <h2>Education</h2>
    `;
      formData.education.forEach(edu => {
        if (edu.degree || edu.institution) {
          html += `
  <div class="education-item">
    <div class="degree">${edu.degree}</div>
    <div class="institution">${edu.institution}${edu.year ? ` | ${edu.year}` : ''}</div>
  </div>
`;
        }
      });
    }

    if (formData.skills && Object.keys(formData.skills).length > 0) {
      html += `
      <h2>Technical Skills</h2>
    `;
      Object.entries(formData.skills).forEach(([category, skillList]) => {
        const validSkills = skillList.filter(skill => skill.trim());
        if (validSkills.length > 0) {
          html += `
  <div style="margin-bottom: -2px; line-height: 1.4;">
    <strong style="font-size: 12px;">${category}:</strong>
    <span style="font-size: 12px;"> ${validSkills.join(' • ')}</span>
  </div>
`;
        }
      });
    }

    if (formData.certifications && formData.certifications.some(cert => cert.title || cert.institution)) {
      html += `
      <h2>Certifications & Training</h2>
    `;
      formData.certifications.forEach(cert => {
        if (cert.title || cert.institution) {
          html += `
          <div class="cert-item">
            <div class="cert-title">${cert.title}</div>
            <div class="institution">${cert.institution}${cert.year ? ` | ${cert.year}` : ''}</div>
          </div>
`;
        }
      });
    }

    html += `
    </body>
    </html>`;
    return html;
  };

  const downloadPDF = () => {
    const html = generateCVHTML();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(html);
    printWindow.document.close();
    
    printWindow.onload = () => {
      printWindow.print();
    };
  };

  const downloadHTML = () => {
    const html = generateCVHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.fullName.replace(/\s+/g, '_')}_CV.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Selector */}
        {/* <div className="sticky top-0 z-20 py-2 bg-gray-50/95 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-gray-700">CV Profile:</h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={saveCurrentProfile}
                  className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                  <Save className="w-4 h-4" />
                  Save Profile
                </button>
                <button
                  onClick={createNewProfile}
                  className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                >
                  <Plus className="w-4 h-4" />
                  New Profile
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(profiles).map((profileName) => (
                <div key={profileName} className="relative group">
                  <button
                    onClick={() => switchProfile(profileName)}
                    className={`px-4 py-2 rounded-lg transition ${
                      currentProfile === profileName
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {profileName}
                  </button>
                  {Object.keys(profiles).length > 1 && (
                    <button
                      onClick={() => deleteProfile(profileName)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div> */}
        <div className="sticky top-0 z-20 py-2 bg-gray-50/95 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              {/* Left Side: Label & Dropdown */}
              <div className="flex items-center gap-3 flex-1">
                <div className="flex items-center gap-2 shrink-0">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-gray-700">CV Profile:</h3>
                </div>
                
                <div className="relative flex-1 max-w-xs">
                  <select
                    value={currentProfile}
                    onChange={(e) => switchProfile(e.target.value)}
                    className="w-full pl-3 pr-10 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition appearance-none cursor-pointer"
                  >
                    {Object.keys(profiles).map((profileName) => (
                      <option key={profileName} value={profileName}>
                        {profileName}
                      </option>
                    ))}
                  </select>
                  {/* Custom Arrow Icon for the select */}
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Side: Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={saveCurrentProfile}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={createNewProfile}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                >
                  <Plus className="w-4 h-4" />
                  New
                </button>
              </div>

            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6 mt-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-800">ATS-Friendly CV Builder</h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                {showPreview ? 'Edit' : 'Preview'}
              </button>
              <button
                onClick={downloadHTML}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <Download className="w-4 h-4" />
                HTML
              </button>
              <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Download className="w-4 h-4" />
                PDF
              </button>
            </div>
          </div>

          {!showPreview ? (
            <div className="space-y-6">
              {/* Personal Information */}
              <section>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Tagline/Designation (e.g., Software Engineer | React • Node)"
                    value={formData.tagline}
                    onChange={(e) => handleInputChange('tagline', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone *"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Location (City, Country)"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="LinkedIn Profile (e.g., linkedin.com/in/username)"
                    value={formData.linkedin}
                    onChange={(e) => handleInputChange('linkedin', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="GitHub Profile (e.g., github.com/username)"
                    value={formData.github}
                    onChange={(e) => handleInputChange('github', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="url"
                    placeholder="Portfolio URL"
                    value={formData.portfolio}
                    onChange={(e) => handleInputChange('portfolio', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent md:col-span-2"
                  />
                </div>
              </section>

              {/* Professional Summary */}
              <section>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Professional Summary</h2>
                <textarea
                  placeholder="Brief professional summary (2-3 sentences highlighting your experience and key skills)"
                  value={formData.summary}
                  onChange={(e) => handleInputChange('summary', e.target.value)}
                  rows="4"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </section>

              {/* Work Experience */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-700">Professional Experience</h2>
                  <button
                    onClick={addExperience}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Experience
                  </button>
                </div>
                {formData.experiences.map((exp, expIndex) => (
                  <div key={expIndex} className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-gray-700">Experience {expIndex + 1}</h3>
                      {formData.experiences.length > 1 && (
                        <button
                          onClick={() => removeExperience(expIndex)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Job Title *"
                        value={exp.title}
                        onChange={(e) => updateExperience(expIndex, 'title', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Company Name *"
                        value={exp.company}
                        onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Start Date (e.g., Jan 2020)"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(expIndex, 'startDate', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="End Date (e.g., Dec 2022 or Present)"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(expIndex, 'endDate', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700">Responsibilities & Achievements</label>
                        <button
                          onClick={() => addResponsibility(expIndex)}
                          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          Add Point
                        </button>
                      </div>
                      {exp.responsibilities.map((resp, respIndex) => (
                        <div key={respIndex} className="flex gap-2">
                          <input
                            type="text"
                            placeholder="• Start with an action verb (Led, Developed, Increased...)"
                            value={resp}
                            onChange={(e) => updateResponsibility(expIndex, respIndex, e.target.value)}
                            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {exp.responsibilities.length > 1 && (
                            <button
                              onClick={() => removeResponsibility(expIndex, respIndex)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>

              {/* Education */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-700">Education</h2>
                  <button
                    onClick={addEducation}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Education
                  </button>
                </div>
                {formData.education.map((edu, eduIndex) => (
                  <div key={eduIndex} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-gray-700">Education {eduIndex + 1}</h3>
                      {formData.education.length > 1 && (
                        <button
                          onClick={() => removeEducation(eduIndex)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <input
                        type="text"
                        placeholder="Degree (e.g., B.Sc. Computer Science)"
                        value={edu.degree}
                        onChange={(e) => updateEducation(eduIndex, 'degree', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Institution Name"
                        value={edu.institution}
                        onChange={(e) => updateEducation(eduIndex, 'institution', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Year & Details (e.g., 2016 - 2021 | CGPA: 3.59)"
                        value={edu.year}
                        onChange={(e) => updateEducation(eduIndex, 'year', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                ))}
              </section>

              {/* Skills */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-700">Technical Skills</h2>
                  <button
                    onClick={addSkillCategory}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Category
                  </button>
                </div>
                
                {Object.entries(formData.skills).map(([category, skillList], catIndex) => (
                  <div key={catIndex} className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-700">{category}</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => addSkill(category)}
                          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          Add Skill
                        </button>
                        {Object.keys(formData.skills).length > 1 && (
                          <button
                            onClick={() => removeSkillCategory(category)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {skillList.map((skill, skillIndex) => (
                        <div key={skillIndex} className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Skill (e.g., React.js)"
                            value={skill}
                            onChange={(e) => updateSkill(category, skillIndex, e.target.value)}
                            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {skillList.length > 1 && (
                            <button
                              onClick={() => removeSkill(category, skillIndex)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>

              {/* Certifications */}
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-700">Certifications & Training</h2>
                  <button
                    onClick={addCertification}
                    className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Certification
                  </button>
                </div>
                {formData.certifications.map((cert, certIndex) => (
                  <div key={certIndex} className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-gray-700">Certification {certIndex + 1}</h3>
                      {formData.certifications.length > 1 && (
                        <button
                          onClick={() => removeCertification(certIndex)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <input
                        type="text"
                        placeholder="Certification Title"
                        value={cert.title}
                        onChange={(e) => updateCertification(certIndex, 'title', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Institution/Platform"
                        value={cert.institution}
                        onChange={(e) => updateCertification(certIndex, 'institution', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Year or Duration"
                        value={cert.year}
                        onChange={(e) => updateCertification(certIndex, 'year', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                ))}
              </section>
            </div>
          ) : (
            <div className="bg-white p-8 border border-gray-200 rounded-lg">
              <div dangerouslySetInnerHTML={{ __html: generateCVHTML() }} />
            </div>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          <h3 className="font-semibold mb-2">💼 Multiple CV Profiles:</h3>
          <ul className="list-disc list-inside space-y-1 mb-3">
            <li>Switch between 4 pre-configured profiles for different job roles</li>
            <li>Click "Save Profile" to save your edits to the current profile</li>
            <li>Create custom profiles with "New Profile" button</li>
            <li>All profiles are saved in your browser (localStorage)</li>
          </ul>
          <h3 className="font-semibold mb-2">💡 Download Instructions:</h3>
          <ul className="list-disc list-inside space-y-1 mb-3">
            <li><strong>PDF Button:</strong> Opens print dialog → Select "Save as PDF" → <strong>IMPORTANT: Uncheck "Headers and footers"</strong> in More Settings → Save</li>
            <li><strong>HTML Button:</strong> Download HTML → Open in browser → Ctrl+P (or Cmd+P on Mac) → Save as PDF with headers/footers disabled</li>
          </ul>
          <h3 className="font-semibold mb-2">💡 ATS Tips:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Use action verbs: Led, Developed, Implemented, Increased, Managed, Built</li>
            <li>Quantify achievements: "Improved performance by 25%" instead of "Improved performance"</li>
            <li>Tailor your CV for each job by switching profiles and tweaking content</li>
            <li>Include keywords from the job description you're applying to</li>
          </ul>
        </div>
      </div>
    </div>
  );
}