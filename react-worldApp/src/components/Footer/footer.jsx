import "./footer.css";

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-column about-section">
          <h3>About Us</h3>
          <p>
            We are dedicated to building clean, responsive, and highly
            functional web solutions for clients worldwide.
          </p>
        </div>

        <div className="footer-column links-section">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-column contact-section">
          <h3>Contact</h3>
          <p>
            Email: <a href="mailto:info@example.com">info@example.com</a>
          </p>
          <p>
            Phone: <a href="tel:+1234567890">+1 (234) 567-890</a>
          </p>
          <p>Location: New York, NY</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 YourCompany. All rights reserved.</p>
      </div>
    </footer>
  );
};
