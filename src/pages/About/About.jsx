import React from "react";
import Card from "../../components/ui/Card/Card";
import "./About.css"
function About() {
  return (
    <div>



  <section class="hero">
        <h1>Misol uchun STYLE CSS</h1>
        <p>  
    width300px;padding:18px;border-radius:12px;
    background:linear-gradient(135deg,#3b82f6,#7c3aed);
    color:white;font-family:Arial;margin:40px auto;text-align:center;
    box-shadow:0 8px 24px rgba(0,0,0,0.4);
  </p>
  <p>bular ishlaydi</p>
    </section>

    <section class="content">
        <div class="card">
            <h3>Bizning Missiya</h3>
            <p>Frontend ishlab chiqaruvchilarga sodda, lekin juda chiroyli section, card, layout va UI elementlarni taqdim etish. Kodlar toza, yengil va to‘liq responsive.</p>
        </div>

        <div class="card">
            <h3>Misol uchun PHYTON kodlari!</h3>
<p>def greet(name):
    return f"Salom, {name}!"

def sum_list(nums):
    total = 0
    for n in nums:
        total += n
    return total

if __name__ == "__main__":
    print(greet("Asliddin"))
    print("Yig'indi:", sum_list([1,2,3,4,5]))</p>


        </div>
    </section>

   
    <section class="team">
        <h2>Bizning jamoa</h2>
        <div class="team-grid">
            <div class="member">
                <div class="avatar">A1</div>
                <h3>Asliddin</h3>
                <p>Frontend Developer</p>
            </div>

            <div class="member">
                <div class="avatar">QZ</div>
                <h3>QZU Team</h3>
                <p>UI Dizayn + Kod</p>
            </div>

            <div class="member">
                <div class="avatar">D3</div>
                <h3>Dizayner</h3>
                <p>Minimal Style Mutaxassisi</p>
            </div>
        </div>
    </section>
    </div>
  );
}

export default About;
