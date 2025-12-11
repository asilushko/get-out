import React from "react";
import "./Home.css"
import { NavLink } from "react-router-dom";
function Home() 

   


{
  return <div>

<section class="hero-box">
  <div class="hero-text">
    <h1>Build Your Future with CODIFY</h1>
    <p>
      Learn programming from zero to advanced level.  
      Modern lessons, real projects, and powerful community.
    </p>
    <button>  <NavLink to="/contact" className="nav-item">
      <h4>     GET STARTED</h4>
          </NavLink></button>
  </div>

  


</section>

<div class="wrap">


<section class="hero">
<h1>QZU — One Page Home</h1>
<p>Hech qanday header yoki footer yo‘q. Faqat asosiy sahifa. Minimal, zamonaviy va juda toza dizayn.</p>
<a href="#services" class="btn">Ko‘proq Ko‘rish</a>
</section>


<section id="services" class="grid3">
<div class="box">
<h3>Premium UI</h3>
<p>Professional dizayn. Kuchli vizuallar. Tez yig‘iladigan sahifalar.</p>
</div>
<div class="box">
<h3>Responsive</h3>
<p>Barcha telefonlarda ideal ishlaydi, layout avtomatik moslashadi.</p>
</div>
<div class="box">
<h3>Fast Load</h3>
<p>Hech qanday JS ishlatilmagan, sayt chaqqon yuklanadi.</p>
</div>
</section>


<section class="banner">
<h2>Loyihangni QZU bilan boshlang</h2>
<p>Yengil struktura, zamonaviy dizayn va ideal UX — hammasi bitta sahifada.</p>
<a href="#" class="btn">Boshlash</a>
</section>



</div>
  
  </div>;
}

export default Home;
