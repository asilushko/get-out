import React from "react";
import "./Footer.css";

function Footer({ sticky = false, className = "" }) {
  return (
  
    <footer class="footer">
  <div class="container footer-content">

    <div class="footer-col">
      <h3>CODIFY</h3>
      <p>Best platform to improve your coding skills.</p>
    </div>

    <div class="footer-col">
      <h4>Links</h4>
      <a href="#">Home</a>
      <a href="#">Courses</a>
      <a href="#">About</a>
      <a href="#">Community</a>
    </div>

    <div class="footer-col">
      <h4>Support</h4>
      <a href="#">Help Center</a>
      <a href="#">FAQ</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Terms & Conditions</a>
    </div>

    <div class="footer-col">
      <h4>Contact</h4>
      <p>Email: info@codify.com</p>
      <p>Phone: +998 90 123 45 67</p>
    </div>

  </div>

  <div class="footer-bottom">
    © 2025 Codify. All Rights Reserved.
  </div>
</footer>
  );
}

export default Footer;
