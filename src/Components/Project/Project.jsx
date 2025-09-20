import React, { useEffect, useRef } from 'react';
import './project.css';
import { FaHotel, FaShoppingCart, FaGithub, FaCalendarAlt, FaMapMarkerAlt, FaCreditCard, FaRocket } from 'react-icons/fa';

const Project = () => {
  const projectCardsRef = useRef([]);
  const headerRef = useRef(null);

  // Projects data featuring your hotel booking app
  const projects = [
    {
      id: 1,
      icon: <FaHotel className="project-icon" />,
      title: "Hotel Booking Platform",
      description: "A comprehensive hotel booking application featuring advanced search with filters, real-time room availability, secure booking system, user profiles, payment integration, and responsive design for seamless cross-device experience.",
      features: [
        "Advanced search with location, dates, and price filters",
        "Real-time room availability and pricing",
        "Secure payment processing with Stripe",
        "User booking history and profile management",
        "Admin dashboard for hotel management",
        "Mobile-responsive design"
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Stripe", "Tailwind CSS"],
      github: "https://github.com/Eniola12-developer/Hotel-booking-app" // ✅ YOUR ACTUAL GITHUB URL ADDED!
    },
    {
      id: 2,
      icon: <FaShoppingCart className="project-icon" />,
      title: "E-commerce Platform (Coming Soon)",
      description: "A modern e-commerce platform currently under development. This project will feature a complete product catalog, advanced shopping cart functionality, secure payment processing, user authentication, and a comprehensive admin dashboard. Built with scalability and exceptional user experience in mind.",
      features: [
        "Product catalog with search and filters",
        "Shopping cart and wishlist functionality", 
        "Secure checkout with multiple payment options",
        "User authentication and order history",
        "Admin panel for product management",
        "Responsive design across all devices"
      ],
      tech: ["React", "Next.js", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      github: null, // No GitHub link yet since it's in development
      comingSoon: true
    }
  ];

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          if (entry.target.classList.contains('project_item')) {
            setTimeout(() => {
              entry.target.style.animationDelay = `${index * 0.2}s`;
              entry.target.classList.add('visible');
            }, 100);
          }
        }
      });
    }, observerOptions);

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    projectCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects-section" id="projects">
      {/* Projects Header */}
      <div className="projects-header" ref={headerRef}>
        <div className="header-content">
          <h2 className="project_header">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="project_text">
            Discover my passion for creating innovative web solutions. From comprehensive booking platforms to scalable e-commerce systems, explore the technologies and features that drive modern digital experiences.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="project_items">
        {projects.map(({ id, icon, title, description, features, tech, github, comingSoon }, index) => (
          <div 
            key={id} 
            className="project_item" 
            ref={(el) => (projectCardsRef.current[index] = el)}
          >
            {/* Project Card */}
            <div className="project_card">
              {/* Project Icon */}
              <div className="project_icon_wrapper">
                <div className="icon_background">
                  {icon}
                </div>
              </div>
              
              <div className="project_content">
                <div className="project_header_content">
                  <h3 className="project_title">{title}</h3>
                  <div className="project_meta">
                    <span className={comingSoon ? "project_status coming-soon-status" : "project_status"}>
                      {comingSoon ? "🚀 Coming Soon" : "Featured"}
                    </span>
                    <span className="project_type">Fullstack</span>
                  </div>
                </div>
                
                <p className="project_desc">{description}</p>
                
                {/* Features - FIXED: Dynamic title based on comingSoon status */}
                <div className={`project_features ${comingSoon ? 'planned-features' : ''}`}>
                  <h4 className="features_title">
                    {comingSoon ? "Planned Features" : "Key Features"}
                  </h4>
                  <div className="features_grid">
                    {features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="feature_item">
                        <div className="feature_icon">
                          {idx === 0 ? <FaCalendarAlt /> : 
                           idx === 1 ? <FaMapMarkerAlt /> : 
                           <FaCreditCard />}
                        </div>
                        <span className="feature_text">{feature}</span>
                      </div>
                    ))}
                    {features.length > 3 && (
                      <div className="feature_more">
                        +{features.length - 3} more features
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Tech Stack */}
                <div className="project_tech">
                  <h4 className="tech_title">Tech Stack</h4>
                  <div className="tech_chips">
                    {tech.map((item, idx) => (
                      <span key={idx} className="tech_chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Links Section */}
                <div className="project_links">
                  {github ? (
                    <a 
                      href={github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="github_link"
                    >
                      <FaGithub className="github_icon" />
                      <span>View on GitHub</span>
                      <svg className="arrow_icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  ) : (
                    <div className="coming-soon-container">
                      <div className="coming-soon-badge">
                        <FaRocket className="rocket-icon" />
                        <span>Under Development</span>
                      </div>
                      <p className="coming-soon-text">
                        This project is actively being built. 
                        <br />
                        <strong>Stay tuned for the launch!</strong>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;