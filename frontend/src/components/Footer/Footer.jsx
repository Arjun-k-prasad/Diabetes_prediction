import { Container, Row, Col } from 'react-bootstrap';
import { 
  FaHeartbeat, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaFacebook, 
  FaTwitter, 
  FaInstagram,
  FaLinkedin
} from 'react-icons/fa';
import { BsDropletHalf } from 'react-icons/bs';

const DiabetesFooter = () => {
  // Footer styles in JSX
  const styles = {
    footer: {
      backgroundColor: '#0a192f',
      color: '#ccd6f6',
      padding: '3rem 0',
      borderTop: '1px solid #64ffda33'
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    logoIcon: {
      position: 'relative',
      display: 'inline-block',
      marginRight: '10px'
    },
    bloodDrop: {
      color: '#ff4d4d',
      fontSize: '2rem',
      animation: 'pulse 2s infinite'
    },
    heartbeat: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: 'white',
      animation: 'heartbeat 1.5s ease infinite'
    },
    logoText: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 700,
      color: 'white',
      lineHeight: 1.2,
      fontSize: '1.2rem'
    },
    heading: {
      color: '#64ffda',
      marginBottom: '1.5rem',
      fontSize: '1.2rem',
      fontWeight: 600
    },
    link: {
      color: '#ccd6f6',
      textDecoration: 'none',
      display: 'block',
      marginBottom: '0.8rem',
      transition: 'all 0.3s ease',
      ':hover': {
        color: '#64ffda',
        transform: 'translateX(5px)'
      }
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1rem'
    },
    contactIcon: {
      marginRight: '10px',
      color: '#64ffda',
      fontSize: '1.2rem'
    },
    socialIcon: {
      color: '#ccd6f6',
      fontSize: '1.5rem',
      marginRight: '1rem',
      transition: 'all 0.3s ease',
      ':hover': {
        color: '#64ffda',
        transform: 'translateY(-3px)'
      }
    },
    copyright: {
      backgroundColor: '#020c1b',
      padding: '1.5rem 0',
      textAlign: 'center',
      color: '#8892b0',
      fontSize: '0.9rem',
      borderTop: '1px solid #64ffda33'
    }
  };

  // Keyframes for animations
  const Keyframes = () => (
    <style>
      {`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes heartbeat {
          0% { transform: translate(-50%, -50%) scale(1); }
          25% { transform: translate(-50%, -50%) scale(1.1); }
          50% { transform: translate(-50%, -50%) scale(1); }
          75% { transform: translate(-50%, -50%) scale(1.1); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
      `}
    </style>
  );

  return (
    <>
      <Keyframes />
      
      {/* Main Footer */}
      <footer style={styles.footer}>
        <Container>
          <Row>
            {/* Brand/About Column */}
            <Col lg={4} md={6} className="mb-5 mb-md-0">
              <div style={styles.logoContainer}>
                <div style={styles.logoIcon}>
                  <BsDropletHalf style={styles.bloodDrop} />
                  <FaHeartbeat style={styles.heartbeat} />
                </div>
                <div style={styles.logoText}>
                  <div>Diabetes</div>
                  <div>Guardian</div>
                </div>
              </div>
              <p style={{ lineHeight: 1.6 }}>
                Our AI-powered system helps predict diabetes risk with 95% accuracy. 
                Take control of your health today with our cutting-edge technology.
              </p>
              
              {/* Social Links */}
              <div style={{ marginTop: '1.5rem' }}>
                <a href="#" style={styles.socialIcon}><FaFacebook /></a>
                <a href="#" style={styles.socialIcon}><FaTwitter /></a>
                <a href="#" style={styles.socialIcon}><FaInstagram /></a>
                <a href="#" style={styles.socialIcon}><FaLinkedin /></a>
              </div>
            </Col>

            {/* Quick Links Column */}
            <Col lg={2} md={6} className="mb-4 mb-md-0">
              <h5 style={styles.heading}>Quick Links</h5>
              <a href="#home" style={styles.link}>Home</a>
              <a href="#predict" style={styles.link}>Prediction Tool</a>
              <a href="#about" style={styles.link}>About Diabetes</a>
              <a href="#prevention" style={styles.link}>Prevention Tips</a>
              <a href="#faq" style={styles.link}>FAQ</a>
            </Col>

            {/* Resources Column */}
            <Col lg={2} md={6} className="mb-4 mb-md-0">
              <h5 style={styles.heading}>Resources</h5>
              <a href="#blog" style={styles.link}>Health Blog</a>
              <a href="#research" style={styles.link}>Research Papers</a>
              <a href="#diet" style={styles.link}>Diet Plans</a>
              <a href="#calculator" style={styles.link}>BMI Calculator</a>
              <a href="#glucose" style={styles.link}>Glucose Tracker</a>
            </Col>

            {/* Contact Column */}
            <Col lg={4} md={6}>
              <h5 style={styles.heading}>Contact Us</h5>
              <div style={styles.contactItem}>
                <FaMapMarkerAlt style={styles.contactIcon} />
                <span>123 Medical Drive, Health City, HC 12345</span>
              </div>
              <div style={styles.contactItem}>
                <FaPhone style={styles.contactIcon} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div style={styles.contactItem}>
                <FaEnvelope style={styles.contactIcon} />
                <span>support@diabetesguardian.com</span>
              </div>
              
              {/* Newsletter Subscription */}
              <div style={{ marginTop: '1.5rem' }}>
                <h6 style={{ color: '#64ffda', marginBottom: '1rem' }}>Subscribe to Newsletter</h6>
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Your Email" 
                    style={{ 
                      backgroundColor: '#112240',
                      border: '1px solid #64ffda33',
                      color: '#ccd6f6'
                    }}
                  />
                  <button 
                    className="btn" 
                    style={{ 
                      backgroundColor: '#64ffda',
                      color: '#0a192f',
                      fontWeight: 600
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* Copyright Section */}
      <div style={styles.copyright}>
        <Container>
          <Row>
            <Col>
              &copy; {new Date().getFullYear()} Diabetes Guardian. All Rights Reserved. | 
              <a href="#privacy" style={{ color: '#8892b0', marginLeft: '1rem' }}>Privacy Policy</a> | 
              <a href="#terms" style={{ color: '#8892b0', marginLeft: '1rem' }}>Terms of Service</a>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default DiabetesFooter;