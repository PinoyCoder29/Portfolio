import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import ProfileImg from './image/Jay-Vee.png';
import PortfolioImage1 from './image/Portfolio1.png';
import './App.css';

const App = () => {
  const services = [
    { icon: 'bi-code-slash', title: 'Web Development', description: 'I build responsive and dynamic websites using modern frontend technologies like React.js and Bootstrap.' },
    { icon: 'bi-hdd-network', title: 'Backend Development', description: 'I develop scalable backend systems and APIs using Node.js and Express.js.' },
    { icon: 'bi-database', title: 'Database Management', description: 'I manage and optimize databases using MySQL with efficient data handling.' },
    { icon: 'bi-plug', title: 'API Integration', description: 'I integrate third-party APIs to extend functionality and improve user experience.' },
    { icon: 'bi-palette', title: 'Web Design', description: 'I create visually appealing and user-friendly website designs focused on layout and responsive principles.' },
    { icon: 'bi-github', title: 'Version Control', description: 'I use Git & GitHub for version control, ensuring clean and collaborative development workflows.' },
  ];

  const portfolio = [
    { image: PortfolioImage1, 
      title: 'E-Commerce Website', 
      text: 'A responsive online store with product browsing, shopping cart, checkout, and admin management features.', 
      icons: ['bi-react', 'bi-filetype-jsx', 'bi-bootstrap','bi-github'] }
  ];

  const techStack = [
    { title: 'Frontend', items: ['React.js', 'Bootstrap', 'HTML5 / CSS3','Javascript'] },
    { title: 'Backend', items: ['Node.js', 'Express.js'] },
    { title: 'Database / Storage', items: ['MySQL','XXAMP', 'Cloudinary'] },
    { title: 'Tools / Others', items: ['Git & GitHub', 'Postman', 'VSCode','Vercel (Deployment)'] }
  ];

  return (
    <div style={{ backgroundColor: '#1e1e2f', minHeight: '100vh', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
      {/* Navbar */}
      <nav className='navbar navbar-expand-md navbar-dark px-5'>
        <a href="#" className="navbar-brand d-flex align-items-center">
          <img src={ProfileImg} alt="Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover', marginRight: '10px' }} />
          <span>PinoyCoder</span>
        </a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a href="#" className="nav-link">Home</a></li>
            <li className="nav-item"><a href="#About" className="nav-link">What I Do</a></li>
            <li className="nav-item"><a href="#Portfolio" className="nav-link">Portfolio</a></li>
            <li className="nav-item"><a href="#TechStack" className="nav-link">Tech Stack</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-5 px-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p style={{ color: '#bbb' }}>WELCOME TO MY PORTFOLIO</p>
            <h1>Hi, I'm <span style={{ color: '#ff4c60' }}>Jay-Vee S. Bico</span></h1>
            <h3 style={{ color: '#ddd' }}>
              <TypeAnimation
                sequence={[
                  'A Full Stack Developer', 2000,
                  'An IT Student', 2000,
                  'Passionate About Coding', 2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </h3>
            <p style={{ color: '#aaa' }}>
              I’m passionate about building modern websites and applications that deliver excellent user experiences.
            </p>
            <div className="d-flex align-items-center mb-4">
              <span className="me-3">FIND ME ON</span>
              <a href="#" className="me-3 text-white"><i className="bi bi-facebook"></i></a>
              <a href="#" className="me-3 text-white"><i className="bi bi-instagram"></i></a>
              <a href="#" className="me-3 text-white"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-white"><i className="bi bi-github"></i></a>
            </div>
          </div>
          <div className='col-md-6 px-5 d-flex justify-content-center'>
            <div
              style={{
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                padding: '5px',
                background: 'linear-gradient(135deg, #b63d4b, #1710ad)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(139, 39, 51, 0.4)',
                transition: 'transform 0.3s'
              }}
            >
              <img
                src={ProfileImg}
                alt="Profile"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '5px solid #1e1e2f'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className='p-5 mt-5' id='About'>
        <h1 className="mb-5">What I Do</h1>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 text-center bg-dark text-white shadow-lg rounded-4 p-3">
                <div className="mb-3">
                  <i className={`bi ${service.icon}`} style={{ fontSize: '2.5rem', color: '#ff4c60' }}></i>
                </div>
                <h5>{service.title}</h5>
                <p style={{ color: '#bbb' }}>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className='p-5' id='Portfolio'>
        <div className='container'>
          <h1 className='text-center mb-5'>Portfolio</h1>
          <div className="row g-4">
            {portfolio.map((project, index) => (
              <div className="col-md-4" key={index}>
                <div className="card bg-dark shadow h-100">
                  <div className="card-header text-center">
                    <img src={project.image} alt="" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                  </div>
                  <div className="card-body text-white">
                    <p><span className='text-danger fw-bold'>{project.title}</span></p>
                    <p>{project.text}</p>
                  </div>
                  <div className='card-footer d-flex justify-content-center gap-3'>
                    {project.icons.map((iconClass, idx) => (
                      <i key={idx} className={`bi ${iconClass}`} style={{ fontSize: '1.5rem', color: '#ff4c60' }}></i>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className='p-5' id='TechStack'>
        <h1 className='text-center mb-5'>Tech Stack</h1>
        <div className="row g-4">
          {techStack.map((stack, index) => (
            <div className="col-md-3" key={index}>
              <div className="card bg-dark shadow text-light h-100">
                <div className="card-header text-center">
                  <h5>{stack.title}</h5>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled">
                    {stack.items.map((item, idx) => (
                      <li key={idx}><i className="bi bi-check-circle me-2 text-success"></i>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
     

     <section className='p-5'>
      <div className="row">
        <div className="col-md-6">
          <h1 className='text-center'>Experience</h1>
          <div className="card bg-dark shadow">
            <div className="card-body">
             <ul className='text-white'>
              <li className=''>
                <a className='nav-link' href=""></a></li>
              <li><a href=""></a></li>
              <li><a href=""></a></li>
             </ul>

            </div>
          </div>
        </div>
        <div className="col-md-6">
          <h1 className='text-center'>Certifications</h1>
            <div className="card bg-dark shadow">
            <div className="card-body">
             <ul className='text-white'>
              <li className=''><a className='nav-link' href="">Computer Systems Servicing NCII (2025)</a></li>
              <li className=''><a className='nav-link' href="">JavaScript Essentials 1</a></li>
              <li className=''><a className='nav-link' href="">Python Essentials 1</a></li>
              <li className=''><a className='nav-link' href="">HTML Essentials </a></li>
             </ul>

            </div> 
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className='bg-dark'>
      <p className='text-center'>More Projects Coming Soon...</p>
      
      </div>

     </section>
    </div>
  );
}

export default App;
