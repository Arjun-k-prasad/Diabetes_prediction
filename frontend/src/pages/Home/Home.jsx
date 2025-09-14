import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);
  const [particles, setParticles] = useState([]);

  // Statistics data
  const stats = [
    { number: '463M', label: 'People with Diabetes Worldwide', color: '#FF6B6B' },
    { number: '95%', label: 'Accuracy Rate', color: '#4ECDC4' },
    { number: '10s', label: 'Quick Prediction Time', color: '#45B7D1' },
    { number: '24/7', label: 'Always Available', color: '#96CEB4' }
  ];

  // Features data
  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms analyze your health data with precision',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '⚡',
      title: 'Instant Results',
      description: 'Get your diabetes risk assessment in seconds, not days',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your health data is encrypted and never stored on our servers',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '📊',
      title: 'Detailed Reports',
      description: 'Comprehensive analysis with personalized recommendations',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Endocrinologist',
      text: 'This system has revolutionized how we approach early diabetes detection.',
      avatar: '👩‍⚕️',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Patient',
      text: 'Early detection helped me make lifestyle changes before it was too late.',
      avatar: '👨‍💼',
      rating: 5
    },
    {
      name: 'Dr. Robert Smith',
      role: 'Family Physician',
      text: 'Incredibly accurate and user-friendly. A game-changer for preventive care.',
      avatar: '👨‍⚕️',
      rating: 5
    }
  ];

  // Initialize particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    }));
    setParticles(newParticles);
    setIsVisible(true);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        y: particle.y <= -10 ? 110 : particle.y - particle.speed * 0.1
      })));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Cycle through stats
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const customStyles = `
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      position: relative;
      overflow: hidden;
    }
    
    .particle {
      position: absolute;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      pointer-events: none;
      transition: transform 0.1s linear;
    }
    
    .hero-content {
      position: relative;
      z-index: 2;
      padding-top: 100px;
    }
    
    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      background: linear-gradient(45deg, #fff, #f0f0f0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 2rem;
      animation: fadeInUp 1s ease-out;
    }
    
    .hero-subtitle {
      font-size: 1.5rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 3rem;
      animation: fadeInUp 1s ease-out 0.3s both;
    }
    
    .cta-button {
      background: linear-gradient(45deg, #FF6B6B, #FF8E8E);
      border: none;
      padding: 15px 40px;
      font-size: 1.2rem;
      font-weight: 600;
      border-radius: 50px;
      color: white;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s ease;
      box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
      animation: fadeInUp 1s ease-out 0.6s both;
    }
    
    .cta-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(255, 107, 107, 0.4);
      color: white;
    }
    
    .stats-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 2rem;
      text-align: center;
      transition: all 0.3s ease;
      height: 200px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    
    .stats-card:hover {
      transform: translateY(-10px);
      background: rgba(255, 255, 255, 0.15);
    }
    
    .feature-card {
      background: white;
      border-radius: 20px;
      padding: 2.5rem;
      margin-bottom: 2rem;
      transition: all 0.3s ease;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      border: none;
      height: 100%;
    }
    
    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    }
    
    .feature-icon {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      margin: 0 auto 1.5rem;
      color: white;
    }
    
    .testimonial-card {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      margin: 1rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      text-align: center;
    }
    
    .testimonial-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
    }
    
    .avatar {
      width: 80px;
      height: 80px;
      background: linear-gradient(45deg, #667eea, #764ba2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      margin: 0 auto 1rem;
    }
    
    .rating {
      color: #FFD700;
      font-size: 1.2rem;
      margin: 1rem 0;
    }
    
    .section-padding {
      padding: 100px 0;
    }
    
    .floating-shapes {
      position: absolute;
      width: 100%;
      height: 100%;
      overflow: hidden;
      z-index: 1;
    }
    
    .shape {
      position: absolute;
      opacity: 0.1;
      animation: float 6s ease-in-out infinite;
    }
    
    .shape:nth-child(1) {
      top: 20%;
      left: 10%;
      animation-delay: 0s;
    }
    
    .shape:nth-child(2) {
      top: 60%;
      right: 10%;
      animation-delay: 2s;
    }
    
    .shape:nth-child(3) {
      bottom: 20%;
      left: 20%;
      animation-delay: 4s;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(180deg); }
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 0.2; }
      50% { opacity: 0.8; }
    }
    
    .pulse-animation {
      animation: pulse 2s ease-in-out infinite;
    }
    
    @media (max-width: 768px) {
      .hero-title { font-size: 2.5rem; }
      .hero-subtitle { font-size: 1.2rem; }
      .feature-card { margin-bottom: 1rem; }
    }
  `;

  return (
    <>
      <style>{customStyles}</style>
      
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center">
        {/* Animated Background Particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity
            }}
          />
        ))}
        
        {/* Floating Shapes */}
        <div className="floating-shapes">
          <div className="shape" style={{ fontSize: '4rem' }}>🔬</div>
          <div className="shape" style={{ fontSize: '3rem' }}>💊</div>
          <div className="shape" style={{ fontSize: '3.5rem' }}>❤️</div>
        </div>
        
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hero-content">
                <h1 className="hero-title">
                  Predict Diabetes
                  <br />
                  <span style={{ color: '#FFD700' }}>Before It's Too Late</span>
                </h1>
                <p className="hero-subtitle">
                  Advanced AI-powered diabetes prediction system that analyzes your health data 
                  to provide early detection and personalized recommendations.
                </p>
                <a href="/predict" className="cta-button">
                  Start Your Assessment 🚀
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row">
                {stats.map((stat, index) => (
                  <div key={index} className="col-6 mb-4">
                    <div 
                      className={`stats-card ${currentStat === index ? 'pulse-animation' : ''}`}
                      style={{ 
                        borderLeft: `5px solid ${stat.color}`,
                        background: currentStat === index 
                          ? 'rgba(255, 255, 255, 0.2)' 
                          : 'rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <h3 style={{ color: stat.color, fontSize: '2.5rem', fontWeight: 'bold' }}>
                        {stat.number}
                      </h3>
                      <p style={{ color: 'white', margin: 0 }}>{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#333' }}>
              Why Choose Our System?
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
              Experience the future of healthcare with our cutting-edge diabetes prediction technology
            </p>
          </div>
          
          <div className="row">
            {features.map((feature, index) => (
              <div key={index} className="col-lg-3 col-md-6 mb-4">
                <div className="feature-card text-center h-100">
                  <div 
                    className="feature-icon"
                    style={{ background: feature.color }}
                  >
                    {feature.icon}
                  </div>
                  <h4 style={{ color: '#333', fontWeight: 'bold', marginBottom: '1rem' }}>
                    {feature.title}
                  </h4>
                  <p style={{ color: '#666', lineHeight: '1.6' }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
              How It Works
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto' }}>
              Three simple steps to get your diabetes risk assessment
            </p>
          </div>
          
          <div className="row">
            <div className="col-lg-4 text-center mb-4">
              <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'rgba(255,255,255,0.2)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 2rem',
                fontSize: '2.5rem'
              }}>
                📝
              </div>
              <h4 style={{ color: 'white', fontWeight: 'bold' }}>Enter Your Data</h4>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                Input your basic health information through our secure form
              </p>
            </div>
            <div className="col-lg-4 text-center mb-4">
              <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'rgba(255,255,255,0.2)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 2rem',
                fontSize: '2.5rem'
              }}>
                🤖
              </div>
              <h4 style={{ color: 'white', fontWeight: 'bold' }}>AI Analysis</h4>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                Our advanced algorithms analyze your data instantly
              </p>
            </div>
            <div className="col-lg-4 text-center mb-4">
              <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'rgba(255,255,255,0.2)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 2rem',
                fontSize: '2.5rem'
              }}>
                📊
              </div>
              <h4 style={{ color: 'white', fontWeight: 'bold' }}>Get Results</h4>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                Receive detailed predictions and personalized recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#333' }}>
              What Our Users Say
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>
              Trusted by healthcare professionals and patients worldwide
            </p>
          </div>
          
          <div className="row">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="col-lg-4">
                <div className="testimonial-card">
                  <div className="avatar">
                    {testimonial.avatar}
                  </div>
                  <div className="rating">
                    {'★'.repeat(testimonial.rating)}
                  </div>
                  <p style={{ fontStyle: 'italic', color: '#666', fontSize: '1.1rem' }}>
                    "{testimonial.text}"
                  </p>
                  <h5 style={{ color: '#333', fontWeight: 'bold' }}>
                    {testimonial.name}
                  </h5>
                  <small style={{ color: '#888' }}>
                    {testimonial.role}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="section-padding text-center" 
        style={{ 
          background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)',
          color: 'white'
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Ready to Take Control of Your Health?
          </h2>
          <p style={{ fontSize: '1.3rem', marginBottom: '3rem', opacity: 0.9 }}>
            Join thousands of users who've taken the first step towards better health
          </p>
          <a 
            href="/predict"
            className="btn btn-light btn-lg px-5 py-3"
            style={{ 
              fontSize: '1.2rem', 
              fontWeight: 'bold',
              borderRadius: '50px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            }}
          >
            Start Your Free Assessment Now 🎯
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;