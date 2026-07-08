import React from 'react'

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__logo">🍱 OoruEats</p>
          <p>Homestyle food from your ooru, delivered fresh.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>mrsalman568888@gmai.com</p>
          <p>+91 9677874550</p>
        </div>
        <div>
          <h4>Hours</h4>
          <p>Everyday: 8:00 AM - 10:30 PM</p>
        </div>
      </div>
      <p className="footer__bottom">© {new Date().getFullYear()} OoruEats. Built as a portfolio project.</p>
    </footer>
  )
}
