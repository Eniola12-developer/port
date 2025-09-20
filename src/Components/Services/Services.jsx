import React, { useEffect, useRef } from 'react';
import './Services.css';
import { services } from '../data';

const Service = () => {
  const serviceCardsRef = useRef([]);
  const headerRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          // Stagger animation for service cards
          if (entry.target.classList.contains('service_list')) {
            setTimeout(() => {
              entry.target.style.animationDelay = `${index * 0.2}s`;
            }, 100);
          }
        }
      });
    }, observerOptions);

    // Observe header
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    // Observe service cards
    serviceCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="services-section" id="services">
      {/* Services Header with Animation */}
      <div 
        className="services-header" 
        ref={headerRef}
      >
        <div className="header-content">
          <h2 className="service_header">My Services</h2>
          <div className="underline"></div>
          <p className="text">
            I specialize in creating innovative digital solutions that drive business growth. 
            From concept to deployment, I deliver high-quality web applications that exceed expectations.
          </p>
        </div>
      </div>

      {/* Services Grid with Animation */}
      <div className="service_container">
        {services.map(({ id, icon, head, desc }, index) => (
          <div 
            key={id} 
            className="service_list" 
            ref={(el) => (serviceCardsRef.current[index] = el)}
          >
            {/* Animated Service Icon */}
            <div className="service_icon">
              <div className="icon_wrapper">
                <span className="icon">{icon}</span>
                <div className="icon_glow"></div>
              </div>
            </div>
            
            {/* Animated Service Title */}
            <div className="service_content">
              <h3 className="service_title">{head}</h3>
              
              {/* Animated Service Description */}
              <div className="service_desc_wrapper">
                <p className="service_desc">{desc}</p>
              </div>
            </div>
            
            {/* Animated Service Stats */}
            <div className="service_stats">
              <div className="stat_item">
                <span className="stat_number">100%</span>
                <span className="stat_label">Satisfaction</span>
              </div>
              <div className="stat_item">
                <span className="stat_number">24/7</span>
                <span className="stat_label">Support</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Animated Call to Action */}
      <div className="services_cta">
        <div className="cta_content">
          <h3>Ready to bring your ideas to life?</h3>
          <button className="cta_button">Start Your Project</button>
        </div>
      </div>
    </section>
  );
};

export default Service;