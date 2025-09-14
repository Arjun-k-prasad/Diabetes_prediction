import { useState, useEffect } from 'react';
import { Container, Navbar, Nav, Dropdown, NavDropdown } from 'react-bootstrap';
import { 
  FaClinicMedical, 
  FaUserCircle, 
  FaSignOutAlt, 
  FaChartLine, 
  FaInfoCircle,
  FaHeartbeat
} from 'react-icons/fa';
import { BsDropletHalf } from 'react-icons/bs';

const DiabetesNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeKey, setActiveKey] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation styles directly in JSX
  const styles = {
    navbar: {
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      ...(scrolled ? {
        backgroundColor: 'rgba(10, 25, 47, 0.95)',
        boxShadow: '0 10px 30px -10px rgba(2, 12, 27, 0.7)'
      } : {
        backgroundColor: 'rgba(10, 25, 47, 0.85)'
      })
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 700,
      color: 'white'
    },
    logoIcon: {
      position: 'relative',
      display: 'inline-block',
      marginRight: '8px'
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
    navLink: {
      color: '#ccd6f6',
      margin: '0 0.5rem',
      padding: '0.5rem 1rem',
      position: 'relative',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center'
    },
    activeNavLink: {
      color: '#64ffda !important'
    },
    navUnderline: {
      position: 'absolute',
      bottom: '-5px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '30px',
      height: '2px',
      backgroundColor: '#64ffda',
      borderRadius: '2px'
    },
    navIcon: {
      marginRight: '8px',
      transition: 'all 0.3s ease'
    },
    userAvatar: {
      position: 'relative',
      display: 'inline-block'
    },
    avatarPulse: {
      position: 'absolute',
      top: '-3px',
      left: '-3px',
      right: '-3px',
      bottom: '-3px',
      border: '2px solid rgba(100, 255, 218, 0.4)',
      borderRadius: '50%',
      animation: 'pulse-border 2s infinite'
    },
    dropdownMenu: {
      animation: 'fadeIn 0.3s ease',
      backgroundColor: '#0a192f',
      border: '1px solid #64ffda33'
    },
    dropdownItem: {
      color: '#ccd6f6',
      transition: 'all 0.2s ease',
      ':hover': {
        backgroundColor: '#112240',
        color: '#64ffda'
      }
    }
  };

  // Keyframes as style tag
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
        @keyframes pulse-border {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}
    </style>
  );

  return (
    <>
      <Keyframes />
      <Navbar 
        expand="lg" 
        fixed="top"
        style={styles.navbar}
        variant="dark"
      >
        <Container>
          {/* Brand/Logo with Animation */}
          <Navbar.Brand 
            href="/" 
            style={styles.brand}
            onClick={() => setActiveKey('home')}
          >
            <div style={styles.logoIcon}>
              <BsDropletHalf style={styles.bloodDrop} />
              <FaHeartbeat style={styles.heartbeat} />
            </div>
            <div>
              <div>Diabetes</div>
              <div>Guardian</div>
            </div>
          </Navbar.Brand>

          {/* Mobile Toggle Button */}
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <div className="animated-hamburger">
              <span />
              <span />
              <span />
            </div>
          </Navbar.Toggle>

          {/* Navigation Links */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto" activeKey={activeKey}>
              <Nav.Link
                href="#home"
                eventKey="home"
                style={{
                  ...styles.navLink,
                  ...(activeKey === 'home' && styles.activeNavLink)
                }}
                onClick={() => setActiveKey('home')}
              >
                <FaClinicMedical style={styles.navIcon} />
                Home
                {activeKey === 'home' && <div style={styles.navUnderline} />}
              </Nav.Link>
              
              <Nav.Link
                href="#predict"
                eventKey="predict"
                style={{
                  ...styles.navLink,
                  ...(activeKey === 'predict' && styles.activeNavLink)
                }}
                onClick={() => setActiveKey('predict')}
              >
                <FaChartLine style={styles.navIcon} />
                Prediction
                {activeKey === 'predict' && <div style={styles.navUnderline} />}
              </Nav.Link>
              
              <Nav.Link
                href="#about"
                eventKey="about"
                style={{
                  ...styles.navLink,
                  ...(activeKey === 'about' && styles.activeNavLink)
                }}
                onClick={() => setActiveKey('about')}
              >
                <FaInfoCircle style={styles.navIcon} />
                About
                {activeKey === 'about' && <div style={styles.navUnderline} />}
              </Nav.Link>
            </Nav>

            {/* User Dropdown */}
            <Dropdown>
              <Dropdown.Toggle 
                variant="link" 
                id="dropdown-user" 
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ccd6f6',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <div style={styles.userAvatar}>
                  <FaUserCircle size={24} />
                  <div style={styles.avatarPulse} />
                </div>
                <span className="d-none d-lg-inline ms-2">My Account</span>
              </Dropdown.Toggle>

              <Dropdown.Menu style={styles.dropdownMenu}>
                <Dropdown.Item 
                  href="#profile" 
                  style={styles.dropdownItem}
                >
                  Profile
                </Dropdown.Item>
                <Dropdown.Item 
                  href="#settings" 
                  style={styles.dropdownItem}
                >
                  Settings
                </Dropdown.Item>
                <Dropdown.Divider style={{ borderColor: '#64ffda33' }} />
                <Dropdown.Item 
                  href="#logout" 
                  style={{ ...styles.dropdownItem, color: '#ff6b6b' }}
                >
                  <FaSignOutAlt className="me-2" /> Sign Out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hamburger Animation Styles */}
      <style>
        {`
          .animated-hamburger span {
            display: block;
            width: 25px;
            height: 3px;
            margin: 5px auto;
            background: white;
            transition: all 0.3s ease;
          }
          .navbar-toggler[aria-expanded="true"] .animated-hamburger span:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }
          .navbar-toggler[aria-expanded="true"] .animated-hamburger span:nth-child(2) {
            opacity: 0;
          }
          .navbar-toggler[aria-expanded="true"] .animated-hamburger span:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }
        `}
      </style>
    </>
  );
};

export default DiabetesNavbar;





















// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isSearchOpen, setIsSearchOpen] = useState(false);

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Navigation items
//   const navItems = [
//     { 
//       name: 'Home', 
//       href: '#home', 
//       icon: '🏠'
//     },
//     { 
//       name: 'Services', 
//       href: '#services', 
//       icon: '🔬',
//       dropdown: [
//         { name: 'Diabetes Prediction', href: '#prediction', icon: '🩺' },
//         { name: 'Health Analysis', href: '#analysis', icon: '📊' },
//         { name: 'Risk Assessment', href: '#risk', icon: '⚠️' },
//         { name: 'Consultation', href: '#consultation', icon: '👨‍⚕️' }
//       ]
//     },
//     { 
//       name: 'About', 
//       href: '#about', 
//       icon: 'ℹ️',
//       dropdown: [
//         { name: 'Our Mission', href: '#mission', icon: '🎯' },
//         { name: 'Team', href: '#team', icon: '👥' },
//         { name: 'Technology', href: '#tech', icon: '🤖' }
//       ]
//     },
//     { 
//       name: 'Resources', 
//       href: '#resources', 
//       icon: '📚',
//       dropdown: [
//         { name: 'Health Tips', href: '#tips', icon: '💡' },
//         { name: 'Research', href: '#research', icon: '🔬' },
//         { name: 'FAQs', href: '#faq', icon: '❓' },
//         { name: 'Blog', href: '#blog', icon: '📝' }
//       ]
//     },
//     { 
//       name: 'Contact', 
//       href: '#contact', 
//       icon: '📞'
//     }
//   ];

//   const customStyles = `
//     .modern-navbar {
//       position: fixed;
//       top: 0;
//       width: 100%;
//       z-index: 1000;
//       transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
//       background: rgba(255, 255, 255, 0.95);
//       backdrop-filter: blur(20px);
//       border-bottom: 1px solid rgba(255, 255, 255, 0.2);
//       box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
//     }

//     .navbar-scrolled {
//       background: rgba(255, 255, 255, 0.98);
//       backdrop-filter: blur(25px);
//       box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
//       padding: 0.5rem 0;
//     }

//     .navbar-brand {
//       font-size: 1.8rem;
//       font-weight: 800;
//       background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//       -webkit-background-clip: text;
//       -webkit-text-fill-color: transparent;
//       text-decoration: none;
//       transition: all 0.3s ease;
//       display: flex;
//       align-items: center;
//       gap: 0.5rem;
//     }

//     .navbar-brand:hover {
//       transform: scale(1.05);
//       filter: drop-shadow(0 5px 15px rgba(102, 126, 234, 0.3));
//     }

//     .brand-icon {
//       width: 40px;
//       height: 40px;
//       background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//       border-radius: 50%;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       color: white;
//       font-size: 1.2rem;
//       animation: pulse 2s ease-in-out infinite;
//     }

//     @keyframes pulse {
//       0%, 100% { transform: scale(1); }
//       50% { transform: scale(1.1); }
//     }

//     .nav-link {
//       color: #333 !important;
//       font-weight: 600;
//       padding: 0.75rem 1.25rem !important;
//       border-radius: 25px;
//       transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
//       position: relative;
//       display: flex;
//       align-items: center;
//       gap: 0.5rem;
//       text-decoration: none;
//       margin: 0 0.25rem;
//     }

//     .nav-link:hover {
//       color: #667eea !important;
//       background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
//       transform: translateY(-2px);
//       box-shadow: 0 5px 20px rgba(102, 126, 234, 0.2);
//     }

//     .nav-link::before {
//       content: '';
//       position: absolute;
//       bottom: 0;
//       left: 50%;
//       width: 0;
//       height: 2px;
//       background: linear-gradient(135deg, #667eea, #764ba2);
//       transition: all 0.3s ease;
//       transform: translateX(-50%);
//     }

//     .nav-link:hover::before {
//       width: 80%;
//     }

//     .dropdown-menu {
//       background: rgba(255, 255, 255, 0.95);
//       backdrop-filter: blur(20px);
//       border: 1px solid rgba(255, 255, 255, 0.2);
//       border-radius: 15px;
//       box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
//       padding: 1rem;
//       margin-top: 0.5rem;
//       min-width: 250px;
//       animation: dropdownSlide 0.3s ease-out;
//     }

//     @keyframes dropdownSlide {
//       from {
//         opacity: 0;
//         transform: translateY(-10px);
//       }
//       to {
//         opacity: 1;
//         transform: translateY(0);
//       }
//     }

//     .dropdown-item {
//       padding: 0.75rem 1rem;
//       border-radius: 10px;
//       transition: all 0.3s ease;
//       display: flex;
//       align-items: center;
//       gap: 0.75rem;
//       color: #333;
//       text-decoration: none;
//       font-weight: 500;
//     }

//     .dropdown-item:hover {
//       background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
//       color: #667eea;
//       transform: translateX(5px);
//     }

//     .search-container {
//       position: relative;
//       display: flex;
//       align-items: center;
//     }

//     .search-input {
//       width: 0;
//       padding: 0.5rem 0;
//       border: none;
//       background: transparent;
//       border-bottom: 2px solid transparent;
//       transition: all 0.4s ease;
//       outline: none;
//       color: #333;
//       font-weight: 500;
//     }

//     .search-input.open {
//       width: 200px;
//       padding: 0.5rem 1rem;
//       border-bottom-color: #667eea;
//       background: rgba(102, 126, 234, 0.05);
//       border-radius: 25px;
//     }

//     .search-btn {
//       background: none;
//       border: none;
//       color: #667eea;
//       font-size: 1.2rem;
//       padding: 0.5rem;
//       border-radius: 50%;
//       transition: all 0.3s ease;
//       cursor: pointer;
//     }

//     .search-btn:hover {
//       background: rgba(102, 126, 234, 0.1);
//       transform: scale(1.1);
//     }

//     .cta-button {
//       background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
//       color: white;
//       border: none;
//       padding: 0.75rem 1.5rem;
//       border-radius: 25px;
//       font-weight: 600;
//       text-decoration: none;
//       transition: all 0.3s ease;
//       box-shadow: 0 5px 20px rgba(255, 107, 107, 0.3);
//       display: flex;
//       align-items: center;
//       gap: 0.5rem;
//     }

//     .cta-button:hover {
//       transform: translateY(-2px);
//       box-shadow: 0 8px 30px rgba(255, 107, 107, 0.4);
//       color: white;
//     }

//     .mobile-menu-btn {
//       background: none;
//       border: none;
//       font-size: 1.5rem;
//       color: #667eea;
//       padding: 0.5rem;
//       border-radius: 8px;
//       transition: all 0.3s ease;
//     }

//     .mobile-menu-btn:hover {
//       background: rgba(102, 126, 234, 0.1);
//       transform: scale(1.1);
//     }

//     .mobile-menu {
//       position: absolute;
//       top: 100%;
//       left: 0;
//       right: 0;
//       background: rgba(255, 255, 255, 0.98);
//       backdrop-filter: blur(25px);
//       border-radius: 0 0 20px 20px;
//       box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
//       transform: translateY(-20px);
//       opacity: 0;
//       visibility: hidden;
//       transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
//       padding: 2rem;
//     }

//     .mobile-menu.open {
//       transform: translateY(0);
//       opacity: 1;
//       visibility: visible;
//     }

//     .mobile-nav-item {
//       padding: 1rem 0;
//       border-bottom: 1px solid rgba(0, 0, 0, 0.1);
//     }

//     .mobile-nav-item:last-child {
//       border-bottom: none;
//     }

//     .mobile-nav-link {
//       color: #333;
//       text-decoration: none;
//       font-weight: 600;
//       display: flex;
//       align-items: center;
//       gap: 0.75rem;
//       padding: 0.5rem 0;
//       transition: all 0.3s ease;
//     }

//     .mobile-nav-link:hover {
//       color: #667eea;
//       transform: translateX(10px);
//     }

//     .notification-badge {
//       position: absolute;
//       top: -5px;
//       right: -5px;
//       background: #FF6B6B;
//       color: white;
//       border-radius: 50%;
//       width: 20px;
//       height: 20px;
//       font-size: 0.7rem;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       animation: bounce 2s ease-in-out infinite;
//     }

//     @keyframes bounce {
//       0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
//       40% { transform: translateY(-5px); }
//       60% { transform: translateY(-3px); }
//     }

//     .user-menu {
//       position: relative;
//     }

//     .user-avatar {
//       width: 40px;
//       height: 40px;
//       border-radius: 50%;
//       background: linear-gradient(135deg, #667eea, #764ba2);
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       color: white;
//       font-weight: bold;
//       cursor: pointer;
//       transition: all 0.3s ease;
//       border: 2px solid transparent;
//     }

//     .user-avatar:hover {
//       border-color: #667eea;
//       transform: scale(1.1);
//       box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
//     }

//     @media (max-width: 768px) {
//       .navbar-brand {
//         font-size: 1.4rem;
//       }
      
//       .brand-icon {
//         width: 35px;
//         height: 35px;
//         font-size: 1rem;
//       }
      
//       .search-input.open {
//         width: 150px;
//       }
//     }
//   `;

//   return (
//     <>
//       <style>{customStyles}</style>
      
//       <nav className={`modern-navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
//         <div className="container">
//           <div className="d-flex justify-content-between align-items-center py-3">
            
//             {/* Brand Logo */}
//             <a href="#home" className="navbar-brand">
//               <div className="brand-icon">
//                 🩺
//               </div>
//               <span>DiabetesAI</span>
//             </a>

//             {/* Desktop Navigation */}
//             <div className="d-none d-lg-flex align-items-center gap-1">
//               {navItems.map((item, index) => (
//                 <div key={index} className="position-relative">
//                   {item.dropdown ? (
//                     <div
//                       className="dropdown"
//                       onMouseEnter={() => setActiveDropdown(index)}
//                       onMouseLeave={() => setActiveDropdown(null)}
//                     >
//                       <a 
//                         href={item.href}
//                         className="nav-link dropdown-toggle"
//                         style={{ cursor: 'pointer' }}
//                       >
//                         <span>{item.icon}</span>
//                         {item.name}
//                       </a>
//                       {activeDropdown === index && (
//                         <div className="dropdown-menu show">
//                           {item.dropdown.map((dropItem, dropIndex) => (
//                             <a
//                               key={dropIndex}
//                               href={dropItem.href}
//                               className="dropdown-item"
//                             >
//                               <span>{dropItem.icon}</span>
//                               {dropItem.name}
//                             </a>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <a href={item.href} className="nav-link">
//                       <span>{item.icon}</span>
//                       {item.name}
//                     </a>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Right Side Actions */}
//             <div className="d-flex align-items-center gap-3">
              
//               {/* Search */}
//               <div className="search-container d-none d-md-flex">
//                 <input
//                   type="text"
//                   className={`search-input ${isSearchOpen ? 'open' : ''}`}
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//                 <button
//                   className="search-btn"
//                   onClick={() => setIsSearchOpen(!isSearchOpen)}
//                 >
//                   🔍
//                 </button>
//               </div>

//               {/* Notifications */}
//               <div className="position-relative d-none d-md-block">
//                 <button className="search-btn">
//                   🔔
//                   <span className="notification-badge">3</span>
//                 </button>
//               </div>

//               {/* User Menu */}
//               <div className="user-menu d-none d-md-block">
//                 <div className="user-avatar">
//                   👤
//                 </div>
//               </div>

//               {/* CTA Button */}
//               <a href="#prediction" className="cta-button d-none d-lg-flex">
//                 <span>🚀</span>
//                 Get Started
//               </a>

//               {/* Mobile Menu Button */}
//               <button
//                 className="mobile-menu-btn d-lg-none"
//                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               >
//                 {isMobileMenuOpen ? '✕' : '☰'}
//               </button>
//             </div>
//           </div>

//           {/* Mobile Menu */}
//           <div className={`mobile-menu d-lg-none ${isMobileMenuOpen ? 'open' : ''}`}>
//             {navItems.map((item, index) => (
//               <div key={index} className="mobile-nav-item">
//                 <a
//                   href={item.href}
//                   className="mobile-nav-link"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   <span>{item.icon}</span>
//                   {item.name}
//                 </a>
//                 {item.dropdown && (
//                   <div className="ps-4">
//                     {item.dropdown.map((dropItem, dropIndex) => (
//                       <a
//                         key={dropIndex}
//                         href={dropItem.href}
//                         className="mobile-nav-link"
//                         style={{ fontSize: '0.9rem', opacity: 0.8 }}
//                         onClick={() => setIsMobileMenuOpen(false)}
//                       >
//                         <span>{dropItem.icon}</span>
//                         {dropItem.name}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
            
//             {/* Mobile CTA */}
//             <div className="mobile-nav-item">
//               <a
//                 href="#prediction"
//                 className="cta-button w-100 justify-content-center"
//                 onClick={() => setIsMobileMenuOpen(false)}
//               >
//                 <span>🚀</span>
//                 Get Started
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;