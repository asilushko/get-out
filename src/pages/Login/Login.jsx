import React from 'react'
import "./login.css"
import { NavLink } from "react-router-dom";
function Contact() {
  return (
  <>
  
  <section className="login-wrapper">
  <div className="login-card">

    <h1>Login</h1>
    <p class="subtitle">Access your account</p>

    <div className="input-group">
      <label>Email</label>
  <input placeholder="example@mail.com"  type="search" />
    </div>

    <div className="input-group">
      <label>Password</label>
      <input placeholder="••••••••"  type="search" />
    </div>

    <button className="login-btn">Login</button>

    <p className="bottom-text">
      Don’t have an account?
      <a href="#">Register</a>
    </p>

  </div>
</section>


  
  
  
  </>


    
  )
}

export default Contact
